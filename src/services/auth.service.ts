import { Prisma } from '@prisma/client';
import jwt from 'jsonwebtoken';

import {
  ConflictUniqueError,
  type ErrorDetail,
  NotFoundError,
  RouteError,
  ValidationError,
} from '#src/common/classes/route-errors.class.ts';
import { AuthMessages, ErrorCodes } from '#src/common/constants.ts';
import {
  ACCESS_TOKEN_EXPIRES_IN,
  AUTH_BEARER_SCHEME,
} from '#src/common/constants.ts';
import type { RoleName } from '#src/common/constants.ts';
import {
  type AccessTokenPayload,
  blacklistAccessToken,
  isRefreshTokenValid,
  revokeRefreshToken,
  signAccessToken,
  signAndStoreRefreshToken,
  verifyRefreshToken,
} from '#src/common/utils/jwt.utils.ts';
import {
  hashPassword,
  verifyPassword,
} from '#src/common/utils/password.utils.ts';
import type {
  AuthSessionResource,
  ChangePasswordRequest,
  LoginRequest,
  RegisterRequest,
} from '#src/entities/auth.entity.ts';
import {
  toUserResource,
  type UserResource,
  type UserWithRole,
} from '#src/entities/user.entity.ts';
import UserRepo from '#src/repos/user.repo.ts';
import UserService from '#src/services/user.service.ts';

async function buildSession(
  user: UserWithRole,
  includeUser = true,
): Promise<AuthSessionResource> {
  const role = user.role.name as RoleName;
  const accessToken = signAccessToken(user.id, role);
  const refreshToken = await signAndStoreRefreshToken(user.id);
  return {
    accessToken,
    refreshToken,
    tokenType: AUTH_BEARER_SCHEME,
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    ...(includeUser ? { user: toUserResource(user) } : {}),
  };
}

/** 6.1.1 Registro */
async function register(input: RegisterRequest): Promise<{
  session?: AuthSessionResource;
  user?: UserResource;
  isActive: boolean;
}> {
  const details: ErrorDetail[] = [];
  const roleId = await UserRepo.findRoleId(input.role);
  if (roleId === null) {
    details.push({ field: 'role', message: AuthMessages.ROLE_NOT_FOUND });
  }
  if (!(await UserRepo.instituteExists(input.instituteId))) {
    details.push({
      field: 'instituteId',
      message: AuthMessages.INSTITUTE_NOT_FOUND,
    });
  } else if (
    !(await UserRepo.careerExistsInInstitute(input.careerId, input.instituteId))
  ) {
    details.push({ field: 'careerId', message: AuthMessages.CAREER_NOT_FOUND });
  }
  if (details.length > 0) throw new ValidationError(details);

  if (await UserRepo.emailTaken(input.email)) {
    throw new ConflictUniqueError('email', AuthMessages.EMAIL_TAKEN);
  }
  if (
    await UserRepo.institutionalIdTaken(
      input.instituteId,
      input.institutionalId,
    )
  ) {
    throw new ConflictUniqueError(
      'institutionalId',
      AuthMessages.INSTITUTIONAL_ID_TAKEN,
    );
  }

  // ESTUDIANTE nace activo; DOCENTE nace inactivo sin tokens
  const isActive = input.role === 'ESTUDIANTE';

  let created: UserWithRole;
  try {
    created = await UserRepo.create({
      roleId: roleId!,
      instituteId: input.instituteId,
      careerId: input.careerId,
      institutionalId: input.institutionalId,
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      passwordHash: await hashPassword(input.password),
      isActive,
    });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2002'
    ) {
      const target = Array.isArray(err.meta?.target) ? err.meta.target : [];
      if (target.includes('email')) {
        throw new ConflictUniqueError('email', AuthMessages.EMAIL_TAKEN);
      }
      throw new ConflictUniqueError(
        'institutionalId',
        AuthMessages.INSTITUTIONAL_ID_TAKEN,
      );
    }
    throw err;
  }

  if (!isActive) {
    return { user: toUserResource(created), isActive: false };
  }

  const updated = await UserRepo.update(created.id, {
    lastLoginAt: new Date(),
  });
  return {
    session: await buildSession(updated, true),
    isActive: true,
  };
}

/** 6.1.2 Inicio de sesión */
async function login(input: LoginRequest): Promise<AuthSessionResource> {
  const user = await UserService.findUserByEmail(input.email);
  if (
    !user ||
    user.deletedAt !== null ||
    !(await verifyPassword(input.password, user.passwordHash))
  ) {
    throw new RouteError(
      ErrorCodes.AUTH_INVALID_CREDENTIALS,
      AuthMessages.INVALID_CREDENTIALS,
    );
  }
  if (!user.isActive) {
    throw new RouteError(
      ErrorCodes.AUTH_USER_INACTIVE,
      AuthMessages.USER_INACTIVE,
    );
  }

  const updated = await UserRepo.update(user.id, { lastLoginAt: new Date() });
  return buildSession(updated, true);
}

/** 6.1.3 Cierre de sesión */
async function logout(
  tokenPayload: AccessTokenPayload,
  refreshToken?: string,
): Promise<void> {
  await blacklistAccessToken(tokenPayload.jti, tokenPayload.exp);
  if (refreshToken) {
    try {
      const refreshPayload = verifyRefreshToken(refreshToken);
      await revokeRefreshToken(refreshPayload.jti);
    } catch {
      // Si el refreshToken ya expiró o es inválido, igual cerramos la sesión
    }
  }
}

/** 6.1.4 Renovar access token (con rotación) */
async function refresh(refreshToken: string): Promise<AuthSessionResource> {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      throw new RouteError(
        ErrorCodes.AUTH_TOKEN_EXPIRED,
        AuthMessages.INVALID_REFRESH,
      );
    }
    throw new RouteError(
      ErrorCodes.AUTH_INVALID_CREDENTIALS,
      AuthMessages.INVALID_REFRESH,
    );
  }

  const valid = await isRefreshTokenValid(payload.jti, payload.sub);
  if (!valid) {
    throw new RouteError(
      ErrorCodes.AUTH_TOKEN_REVOKED,
      AuthMessages.REVOKED_REFRESH,
    );
  }

  // Rotación: invalidar el refresh token anterior de inmediato
  await revokeRefreshToken(payload.jti);

  const user = await UserRepo.findById(payload.sub);
  if (!user) {
    throw new NotFoundError('El usuario no existe.');
  }
  if (!user.isActive) {
    throw new RouteError(
      ErrorCodes.AUTH_USER_INACTIVE,
      AuthMessages.USER_INACTIVE,
    );
  }

  return buildSession(user, false);
}

/** 6.1.5 Perfil propio */
function me(user: UserWithRole): UserResource {
  return toUserResource(user);
}

/** 6.1.6 Cambiar propia contraseña */
async function changePassword(
  user: UserWithRole,
  input: ChangePasswordRequest,
): Promise<void> {
  const isMatch = await verifyPassword(
    input.currentPassword,
    user.passwordHash,
  );
  if (!isMatch) {
    throw new RouteError(
      ErrorCodes.AUTH_INVALID_CREDENTIALS,
      AuthMessages.WRONG_CURRENT_PASSWORD,
    );
  }

  await UserRepo.update(user.id, {
    passwordHash: await hashPassword(input.newPassword),
  });
}

export default {
  register,
  login,
  logout,
  refresh,
  me,
  changePassword,
} as const;
