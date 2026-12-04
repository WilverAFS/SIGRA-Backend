import { Router } from 'express';

import { HttpStatusCodes } from '#src/common/constants.ts';
import Paths from '#src/common/constants.ts';
import { sendSuccess } from '#src/common/utils/response.utils.ts';
import HealthService from '#src/services/health.service.ts';

import academicPeriodRouter from './academic-period.route.ts';
import auditRouter from './audit.route.ts';
import authRouter from './auth.route.ts';
import careerRouter from './career.route.ts';
import dashboardRouter from './dashboard.route.ts';
import instituteRouter from './institute.route.ts';
import materialRouter from './material.route.ts';
import roleRouter from './role.route.ts';
import subjectAssignmentRouter from './subject-assignment.route.ts';
import subjectRouter from './subject.route.ts';
import userRouter from './user.route.ts';

// ========================================================================= //
//                                   EXEC                                    //
// ========================================================================= //

const apiRouter = Router();

// 6.9.3 Verificar salud (público). Si una dependencia crítica está caída
// responde 503 con el mismo HealthResource en `data`, status `degraded` y
// `success` en false.
apiRouter.get(Paths.Health.PATH, async (_req, res) => {
  const health = await HealthService.getHealth();
  if (health.status === 'ok') {
    return sendSuccess(res, health, 'Servicio operativo.');
  }
  return res.status(HttpStatusCodes.SERVICE_UNAVAILABLE).json({
    success: false,
    message: 'Servicio degradado: una o más dependencias no responden.',
    data: health,
  });
});

// 6.2 Usuarios → /api/v1/users/...
apiRouter.use(Paths.Users.PATH, userRouter);

// 6.2 Roles → /api/v1/roles/...
apiRouter.use(Paths.Roles.PATH, roleRouter);
// 6.1 Autenticación → /api/v1/auth/...
apiRouter.use(Paths.Auth.PATH, authRouter);
// 6.3 Institutos → /api/v1/institutes/...
apiRouter.use(Paths.Institutes.PATH, instituteRouter);
// 6.4 Carreras → /api/v1/careers/...
apiRouter.use(Paths.Careers.PATH, careerRouter);
// 6.5 Periodos académicos → /api/v1/academic-periods/...
apiRouter.use(Paths.AcademicPeriods.PATH, academicPeriodRouter);
// 6.6 Materias → /api/v1/subjects/...
apiRouter.use(Paths.Subjects.PATH, subjectRouter);
// 6.7 Asignaciones → /api/v1/subject-assignments/...
apiRouter.use(Paths.SubjectAssignments.PATH, subjectAssignmentRouter);
// 6.8 Materiales y versiones → /api/v1/materials/...
apiRouter.use(Paths.Materials.PATH, materialRouter);

// 6.9 Auditoría → /api/v1/audit-logs/...
apiRouter.use(Paths.AuditLogs.PATH, auditRouter);

// 6.10 Dashboard → /api/v1/dashboard/...
apiRouter.use(Paths.Dashboard.PATH, dashboardRouter);

// ========================================================================= //
//                                    EXPORT                                 //
// ========================================================================= //

export default apiRouter;
