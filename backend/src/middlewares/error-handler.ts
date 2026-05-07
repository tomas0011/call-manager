import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/api-error.js';
import { logger } from '../config/logger.js';
import { sendError } from '../utils/response.js';

export const errorHandler = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
): Response => {
  if (err instanceof ApiError) {
    logger.warn(`[${err.code}] ${err.message} - ${req.method} ${req.path}`);
    return sendError(res, err.statusCode, err.message, err.code);
  }

  logger.error(`Error no manejado: ${err.message}`, {
    method: req.method,
    path: req.path,
    stack: err.stack,
  });

  return sendError(
    res,
    500,
    'Error interno del servidor',
    'INTERNAL_ERROR'
  );
};

export const notFoundHandler = (req: Request, res: Response): Response => {
  logger.warn(`Ruta no encontrada: ${req.method} ${req.path}`);
  return sendError(res, 404, `Ruta ${req.path} no encontrada`, 'NOT_FOUND');
};

export const expressAsyncErrors = (
  fn: (req: Request, res: Response, next: NextFunction) => unknown
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};