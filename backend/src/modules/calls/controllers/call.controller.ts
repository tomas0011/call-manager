import { Request, Response, NextFunction } from 'express';
import { callService } from '../services/call.service.js';
import { createCallDto, updateCallDto, updateCallStateDto, callQueryDto } from '../dtos/call.dto.js';
import { validateBody, validateQuery } from '../../../middlewares/validator.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { sendSuccess, sendCreated, sendPaginated } from '../../../utils/response.js';

/**
 * @swagger
 * /api/calls:
 *   get:
 *     summary: Listar llamadas con filtros
 *     tags: [Calls]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *           enum: [pending, in-progress, completed, callback, cancelled]
 *       - in: query
 *         name: reason
 *         schema:
 *           type: string
 *           enum: [sell, nosell, info, support, complaint, callback]
 *       - in: query
 *         name: clientType
 *         schema:
 *           type: string
 *       - in: query
 *         name: isIn
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Lista de llamadas
 */
export const getCalls = [
  validateQuery(callQueryDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const query = callQueryDto.parse(req.query);
    const result = await callService.findAll(query);
    return sendPaginated(res, result.calls, result.meta);
  }),
];

/**
 * @swagger
 * /api/calls/dashboard:
 *   get:
 *     summary: Obtener métricas del dashboard
 *     tags: [Calls]
 *     responses:
 *       200:
 *         description: Métricas del dashboard
 */
export const getDashboardMetrics = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const metrics = await callService.getDashboardMetrics();
  return sendSuccess(res, metrics);
});

/**
 * @swagger
 * /api/calls/pending-callbacks:
 *   get:
 *     summary: Obtener llamadas pendientes de callback
 *     tags: [Calls]
 *     responses:
 *       200:
 *         description: Lista de callbacks pendientes
 */
export const getPendingCallbacks = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const calls = await callService.findPendingCallbacks();
  return sendSuccess(res, calls);
});

/**
 * @swagger
 * /api/calls/{id}:
 *   get:
 *     summary: Obtener llamada por ID
 *     tags: [Calls]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Llamada encontrada
 *       404:
 *         description: Llamada no encontrada
 */
export const getCallById = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const call = await callService.findById(req.params.id);
  return sendSuccess(res, call);
});

/**
 * @swagger
 * /api/calls:
 *   post:
 *     summary: Crear llamada
 *     tags: [Calls]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - isIn
 *               - clientType
 *               - client
 *               - reason
 *             properties:
 *               note:
 *                 type: string
 *               isIn:
 *                 type: boolean
 *               clientType:
 *                 type: string
 *               client:
 *                 type: string
 *               reason:
 *                 type: string
 *                 enum: [sell, nosell, info, support, complaint, callback]
 *               sell:
 *                 type: string
 *               crosssell:
 *                 type: string
 *               nextCallback:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Llamada creada
 */
export const createCall = [
  validateBody(createCallDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const call = await callService.create(req.body);
    return sendCreated(res, call);
  }),
];

/**
 * @swagger
 * /api/calls/{id}:
 *   put:
 *     summary: Actualizar llamada
 *     tags: [Calls]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Llamada actualizada
 */
export const updateCall = [
  validateBody(updateCallDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const call = await callService.update(req.params.id, req.body);
    return sendSuccess(res, call, 200, 'Llamada actualizada');
  }),
];

/**
 * @swagger
 * /api/calls/{id}/state:
 *   patch:
 *     summary: Actualizar estado de llamada
 *     tags: [Calls]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - state
 *             properties:
 *               state:
 *                 type: string
 *                 enum: [pending, in-progress, completed, callback, cancelled]
 *               note:
 *                 type: string
 *     responses:
 *       200:
 *         description: Estado actualizado
 */
export const updateCallState = [
  validateBody(updateCallStateDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const call = await callService.updateState(req.params.id, req.body);
    return sendSuccess(res, call, 200, 'Estado actualizado');
  }),
];

/**
 * @swagger
 * /api/calls/{id}:
 *   delete:
 *     summary: Eliminar llamada
 *     tags: [Calls]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Llamada eliminada
 */
export const deleteCall = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  await callService.delete(req.params.id);
  return sendSuccess(res, null, 200, 'Llamada eliminada');
});