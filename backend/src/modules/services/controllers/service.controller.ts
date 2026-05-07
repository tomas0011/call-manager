import { Request, Response, NextFunction } from 'express';
import { serviceService } from '../services/service.service.js';
import { createServiceDto, updateServiceDto, serviceQueryDto } from '../dtos/service.dto.js';
import { validateBody, validateQuery } from '../../../middlewares/validator.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { sendSuccess, sendCreated, sendPaginated } from '../../../utils/response.js';

/**
 * @swagger
 * /api/services/search:
 *   get:
 *     summary: Buscar servicios para autocomplete
 *     tags: [Services]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Lista de servicios encontrados
 */
export const searchServices = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { q, limit } = req.query;
  const services = await serviceService.search({
    q: typeof q === 'string' ? q : undefined,
    limit: typeof limit === 'string' ? parseInt(limit, 10) : 10,
  });
  return sendSuccess(res, services);
});

/**
 * @swagger
 * /api/services:
 *   get:
 *     summary: Listar servicios
 *     tags: [Services]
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
 *         name: available
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de servicios
 */
export const getServices = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const query = serviceQueryDto.parse(req.query);
  const result = await serviceService.findAll(query);
  return sendPaginated(res, result.services, result.meta);
});

/**
 * @swagger
 * /api/services/available:
 *   get:
 *     summary: Listar servicios disponibles
 *     tags: [Services]
 *     responses:
 *       200:
 *         description: Lista de servicios disponibles
 */
export const getAvailableServices = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const services = await serviceService.findAvailable();
  return sendSuccess(res, services);
});

/**
 * @swagger
 * /api/services/{id}:
 *   get:
 *     summary: Obtener servicio por ID
 *     tags: [Services]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Servicio encontrado
 *       404:
 *         description: Servicio no encontrado
 */
export const getServiceById = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const service = await serviceService.findById(req.params.id);
  return sendSuccess(res, service);
});

/**
 * @swagger
 * /api/services:
 *   post:
 *     summary: Crear servicio
 *     tags: [Services]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               available:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Servicio creado
 */
export const createService = [
  validateBody(createServiceDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const service = await serviceService.create(req.body);
    return sendCreated(res, service);
  }),
];

/**
 * @swagger
 * /api/services/{id}:
 *   put:
 *     summary: Actualizar servicio
 *     tags: [Services]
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
 *             properties:
 *               name:
 *                 type: string
 *               available:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Servicio actualizado
 */
export const updateService = [
  validateBody(updateServiceDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const service = await serviceService.update(req.params.id, req.body);
    return sendSuccess(res, service, 200, 'Servicio actualizado correctamente');
  }),
];

/**
 * @swagger
 * /api/services/{id}:
 *   delete:
 *     summary: Eliminar servicio
 *     tags: [Services]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Servicio eliminado
 */
export const deleteService = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  await serviceService.delete(req.params.id);
  return sendSuccess(res, null, 200, 'Servicio eliminado correctamente');
});

/**
 * @swagger
 * /api/services/{id}/toggle:
 *   patch:
 *     summary: Toggle disponibilidad de servicio
 *     tags: [Services]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Disponibilidad toggled
 */
export const toggleServiceAvailability = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const service = await serviceService.toggleAvailability(req.params.id);
  return sendSuccess(res, service, 200, 'Disponibilidad actualizada');
});