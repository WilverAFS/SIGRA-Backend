import type { NextFunction, Request, Response } from 'express';
import { randomUUID } from 'node:crypto';

import {
  REQUEST_ID_HEADER,
  REQUEST_ID_MAX_LENGTH,
  REQUEST_ID_SAFE_PATTERN,
} from '#src/common/constants.ts';

// ========================================================================= //
//                                 FUNCTIONS                                 //
// ========================================================================= //

/**
 * Propagar `X-Request-Id` (contrato 2.4): se reutiliza el del cliente si es
 * seguro y, si no viene, el backend genera uno.
 */
export function requestId(req: Request, res: Response, next: NextFunction) {
  const incoming = req.get(REQUEST_ID_HEADER);
  const id =
    incoming &&
    incoming.length <= REQUEST_ID_MAX_LENGTH &&
    REQUEST_ID_SAFE_PATTERN.test(incoming)
      ? incoming
      : randomUUID();
  res.locals.requestId = id;
  res.setHeader(REQUEST_ID_HEADER, id);
  next();
}
