import { Request, Response, NextFunction } from 'express';
import { sellService } from '../services/sell.service.js';
import { createSellDto, updateSellDto } from '../dtos/sell.dto.js';
import { validateBody } from '../../../middlewares/validator.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { sendSuccess, sendCreated } from '../../../utils/response.js';

export const getSells = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const sells = await sellService.findAll();
  return sendSuccess(res, sells);
});

export const getSellById = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const sell = await sellService.findById(req.params.id);
  return sendSuccess(res, sell);
});

export const createSell = [
  validateBody(createSellDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const sell = await sellService.create(req.body);
    return sendCreated(res, sell);
  }),
];

export const updateSell = [
  validateBody(updateSellDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const sell = await sellService.update(req.params.id, req.body);
    return sendSuccess(res, sell, 200, 'Venta actualizada');
  }),
];

export const deleteSell = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  await sellService.delete(req.params.id);
  return sendSuccess(res, null, 200, 'Venta eliminada');
});