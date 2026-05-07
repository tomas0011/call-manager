import { Request, Response, NextFunction } from 'express';
import { crosssellService } from '../services/crosssell.service.js';
import { createCrosssellDto, updateCrosssellDto } from '../dtos/crosssell.dto.js';
import { validateBody } from '../../../middlewares/validator.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { sendSuccess, sendCreated } from '../../../utils/response.js';

export const getCrosssells = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const crosssells = await crosssellService.findAll();
  return sendSuccess(res, crosssells);
});

export const getCrosssellById = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const crosssell = await crosssellService.findById(req.params.id);
  return sendSuccess(res, crosssell);
});

export const createCrosssell = [
  validateBody(createCrosssellDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const crosssell = await crosssellService.create(req.body);
    return sendCreated(res, crosssell);
  }),
];

export const updateCrosssell = [
  validateBody(updateCrosssellDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const crosssell = await crosssellService.update(req.params.id, req.body);
    return sendSuccess(res, crosssell, 200, 'Cross-sell actualizado');
  }),
];

export const deleteCrosssell = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  await crosssellService.delete(req.params.id);
  return sendSuccess(res, null, 200, 'Cross-sell eliminado');
});