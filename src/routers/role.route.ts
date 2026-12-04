import { Router } from 'express';

import Paths from '#src/common/constants.ts';
import { RoleMessages } from '#src/common/constants.ts';
import { authenticate } from '#src/common/middleware/authenticate.middleware.ts';
import { authorizeRoles } from '#src/common/middleware/authorize.middleware.ts';
import { validate } from '#src/common/middleware/validate.middleware.ts';
import { sendSuccess } from '#src/common/utils/response.utils.ts';
import { type IdParams, IdParamsSchema } from '#src/entities/role.entity.ts';
import RoleService from '#src/services/role.service.ts';

const P = Paths.Roles;
const router = Router();

// Matriz 2.3: Roles L para ADMIN, DOCENTE y ESTUDIANTE
router.use(authenticate, authorizeRoles('ADMIN', 'DOCENTE', 'ESTUDIANTE'));

// 6.2.6 Listar roles
router.get(P.Get.PATH, async (_req, res) => {
  const roles = await RoleService.list();
  sendSuccess(res, roles, RoleMessages.LISTED);
});

// 6.2.7 Obtener rol
router.get(
  P.GetOne.PATH,
  validate({ params: IdParamsSchema }),
  async (_req, res) => {
    const { id } = res.locals.params as IdParams;
    const role = await RoleService.getOne(id);
    sendSuccess(res, role, RoleMessages.FOUND);
  },
);

export default router;
