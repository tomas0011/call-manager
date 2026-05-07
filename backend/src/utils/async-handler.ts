import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wrapper para manejar errores async automáticamente
 * Elimina la necesidad de try-catch en cada controller
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export type AsyncController = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<unknown>;