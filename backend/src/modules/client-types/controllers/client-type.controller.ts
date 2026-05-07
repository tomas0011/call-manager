import { Request, Response, NextFunction } from 'express';
import { clientTypeService } from '../services/client-type.service.js';
import { createClientTypeDto, updateClientTypeDto } from '../dtos/client-type.dto.js';
import { validateBody } from '../../../middlewares/validator.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { sendSuccess, sendCreated } from '../../../utils/response.js';

export const getClientTypes = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const clientTypes = await clientTypeService.findAll();
  return sendSuccess(res, clientTypes);
});

export const getClientTypeById = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const clientType = await clientTypeService.findById(req.params.id);
  return sendSuccess(res, clientType);
});

export const createClientType = [
  validateBody(createClientTypeDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const clientType = await clientTypeService.create(req.body);
    return sendCreated(res, clientType);
  }),
];

export const updateClientType = [
  validateBody(updateClientTypeDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const clientType = await clientTypeService.update(req.params.id, req.body);
    return sendSuccess(res, clientType, 200, 'Tipo de cliente actualizado');
  }),
];

export const deleteClientType = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  await clientTypeService.delete(req.params.id);
  return sendSuccess(res, null, 200, 'Tipo de cliente eliminado');
});