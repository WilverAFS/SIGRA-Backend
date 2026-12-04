import { Router } from 'express';

import Paths from '#src/common/constants.ts';
import { UserMessages } from '#src/common/constants.ts';
import { authenticate } from '#src/common/middleware/authenticate.middleware.ts';
import { authorizeRoles } from '#src/common/middleware/authorize.middleware.ts';
import { validate } from '#src/common/middleware/validate.middleware.ts';
import {
  sendCreated,
  sendPage,
  sendSuccess,
} from '#src/common/utils/response.utils.ts';
import {
  type IdParams,
  IdParamsSchema,
} from '#src/common/validation/rules.validation.ts';
import {
  type CreateUserRequest,
  CreateUserSchema,
  type UpdateUserRequest,
  UpdateUserSchema,
  type UserListQuery,
  UserListQuerySchema,
} from '#src/entities/user.entity.ts';
import UserService from '#src/services/user.service.ts';

// ========================================================================= //
//                                 CONSTANTS                                 //
// ========================================================================= //

const P = Paths.Users;

// (contrato 2.3: Usuarios L/E solo para ADMIN).

// ========================================================================= //
//                                   EXEC                                    //
// ========================================================================= //

const router = Router();

router.use(authenticate, authorizeRoles('ADMIN'));

// 6.2.1 Listar usuarios
router.get(
  P.Get.PATH,
  validate({ query: UserListQuerySchema }),
  async (req, res) => {
    const query = res.locals.query as UserListQuery;
    const page = await UserService.list(query);
    sendPage(req, res, page, UserMessages.LISTED);
  },
);

// 6.2.2 Crear usuario
router.post(
  P.Add.PATH,
  validate({ body: CreateUserSchema }),
  async (req, res) => {
    const user = await UserService.create(req.body as CreateUserRequest);
    sendCreated(res, user, UserMessages.CREATED);
  },
);

// 6.2.3 Obtener usuario
router.get(
  P.GetOne.PATH,
  validate({ params: IdParamsSchema }),
  async (_req, res) => {
    const { id } = res.locals.params as IdParams;
    sendSuccess(res, await UserService.getOne(id), UserMessages.FOUND);
  },
);

// 6.2.4 Actualizar usuario (PATCH, actualización parcial)
router.patch(
  P.Update.PATH,
  validate({ params: IdParamsSchema, body: UpdateUserSchema }),
  async (req, res) => {
    const { id } = res.locals.params as IdParams;
    const user = await UserService.update(id, req.body as UpdateUserRequest);
    sendSuccess(res, user, UserMessages.UPDATED);
  },
);

// 6.2.5 Eliminar usuario (baja lógica)
router.delete(
  P.Delete.PATH,
  validate({ params: IdParamsSchema }),
  async (_req, res) => {
    const { id } = res.locals.params as IdParams;
    const authenticatedUser = res.locals.user as { id: number };
    await UserService.remove(id, authenticatedUser.id);
    sendSuccess(res, null, UserMessages.DELETED);
  },
);

// ========================================================================= //
//                                  EXPORT                                   //
// ========================================================================= //

export default router;
