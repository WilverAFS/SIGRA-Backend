import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

import {
  ACCESS_TOKEN_EXPIRES_IN,
  ACCESS_TOKEN_TTL,
  REDIS_BLACKLIST_PREFIX,
  REDIS_REFRESH_TOKEN_PREFIX,
  REFRESH_TOKEN_TTL,
  REFRESH_TTL_SECONDS,
  type RoleName,
} from '#src/common/constants.ts';
import { Env } from '#src/common/env.constants.ts';
import redis, { ensureRedisConnected } from '#src/common/infra/redis.infra.ts';

export interface AccessTokenPayload {
  sub: number;
  role: RoleName;
  jti: string;
  exp?: number;
}

export interface RefreshTokenPayload {
  sub: number;
  jti: string;
}

export function signAccessToken(userId: number, role: RoleName): string {
  const payload: AccessTokenPayload = { sub: userId, role, jti: uuidv4() };
  return jwt.sign(payload, Env.JWT_SECRET, {
    expiresIn: ACCESS_TOKEN_TTL,
  });
}

export async function signAndStoreRefreshToken(
  userId: number,
): Promise<string> {
  await ensureRedisConnected();
  const jti = uuidv4();
  const payload: RefreshTokenPayload = { sub: userId, jti };
  const token = jwt.sign(payload, Env.JWT_REFRESH_SECRET, {
    expiresIn: REFRESH_TOKEN_TTL,
  });
  await redis.set(`${REDIS_REFRESH_TOKEN_PREFIX}${jti}`, String(userId), {
    EX: REFRESH_TTL_SECONDS,
  });
  return token;
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, Env.JWT_SECRET) as unknown as AccessTokenPayload;
}

export function verifyRefreshToken(token: string): RefreshTokenPayload {
  return jwt.verify(
    token,
    Env.JWT_REFRESH_SECRET,
  ) as unknown as RefreshTokenPayload;
}

export async function isRefreshTokenValid(
  jti: string,
  userId: number,
): Promise<boolean> {
  await ensureRedisConnected();
  const stored = await redis.get(`${REDIS_REFRESH_TOKEN_PREFIX}${jti}`);
  return stored === String(userId);
}

export async function revokeRefreshToken(jti: string): Promise<void> {
  await ensureRedisConnected();
  await redis.del(`${REDIS_REFRESH_TOKEN_PREFIX}${jti}`);
}

export async function blacklistAccessToken(
  jti: string,
  exp?: number,
): Promise<void> {
  await ensureRedisConnected();
  const now = Math.floor(Date.now() / 1000);
  const ttl = exp ? Math.max(exp - now, 1) : ACCESS_TOKEN_EXPIRES_IN;
  await redis.set(`${REDIS_BLACKLIST_PREFIX}${jti}`, '1', { EX: ttl });
}

export async function isAccessTokenBlacklisted(jti: string): Promise<boolean> {
  await ensureRedisConnected();
  const exists = await redis.exists(`${REDIS_BLACKLIST_PREFIX}${jti}`);
  return exists === 1;
}
