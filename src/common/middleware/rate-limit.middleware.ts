import type { NextFunction, Request, Response } from 'express';

import { RouteError } from '#src/common/classes/route-errors.class.ts';
import {
  AUTH_RATE_LIMIT_MAX_REQUESTS,
  ErrorCodes,
  RATE_LIMIT_KEY_PREFIX,
  RATE_LIMIT_WINDOW_SECONDS,
  REFRESH_RATE_LIMIT_MAX_REQUESTS,
} from '#src/common/constants.ts';
import redis, { ensureRedisConnected } from '#src/common/infra/redis.infra.ts';

function createRedisLimiter(
  prefix: string,
  maxRequests: number,
  keyExtractor: (req: Request) => string,
) {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      await ensureRedisConnected();
      const key = `${RATE_LIMIT_KEY_PREFIX}:${prefix}:${keyExtractor(req)}`;
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, RATE_LIMIT_WINDOW_SECONDS);
      }
      if (count > maxRequests) {
        const ttl = await redis.ttl(key);
        res.setHeader('Retry-After', String(Math.max(ttl, 1)));
        return next(
          new RouteError(
            ErrorCodes.RATE_LIMIT_EXCEEDED,
            'Demasiados intentos. Intenta de nuevo más tarde.',
          ),
        );
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}

/** 10 req / 15 min por IP + email (para login y register) */
export const authRateLimit = createRedisLimiter(
  'auth',
  AUTH_RATE_LIMIT_MAX_REQUESTS,
  (req) => {
    const ip = req.ip ?? req.socket.remoteAddress ?? 'unknown';
    const body = req.body as { email?: unknown } | undefined;
    const email =
      typeof body?.email === 'string' ? body.email.toLowerCase().trim() : '';
    return `${ip}:${email}`;
  },
);

/** 60 req / 15 min por IP (para refresh) */
export const refreshRateLimit = createRedisLimiter(
  'refresh',
  REFRESH_RATE_LIMIT_MAX_REQUESTS,
  (req) => {
    return req.ip ?? req.socket.remoteAddress ?? 'unknown';
  },
);
