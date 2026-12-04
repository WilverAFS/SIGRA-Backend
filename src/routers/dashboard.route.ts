import { Router } from 'express';

import Paths from '#src/common/constants.ts';
import type { RoleName } from '#src/common/constants.ts';
import { DashboardMessages } from '#src/common/constants.ts';
import { authenticate } from '#src/common/middleware/authenticate.middleware.ts';
import { sendSuccess } from '#src/common/utils/response.utils.ts';
import type { UserWithRole } from '#src/entities/user.entity.ts';
import DashboardService from '#src/services/dashboard.service.ts';

// ========================================================================= //
//                                   EXEC                                    //
// ========================================================================= //

const P = Paths.Dashboard;
const router = Router();

// Matriz 2.3: Dashboard L para cualquier rol autenticado
router.use(authenticate);

// 6.10.1 Obtener resumen del dashboard (adaptado al rol, caché 60 s)
router.get(P.Summary.PATH, async (_req, res) => {
  const user = res.locals.user as UserWithRole;
  const summary = await DashboardService.getSummary(
    user.id,
    user.role.name as RoleName,
  );
  sendSuccess(res, summary, DashboardMessages.SUMMARY);
});

// ========================================================================= //
//                                  EXPORT                                   //
// ========================================================================= //

export default router;
