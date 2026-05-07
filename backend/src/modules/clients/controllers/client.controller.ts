import { Request, Response, NextFunction } from 'express';
import { clientService } from '../services/client.service.js';
import { createClientDto, updateClientDto, clientQueryDto } from '../dtos/client.dto.js';
import { validateBody, validateQuery } from '../../../middlewares/validator.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { sendSuccess, sendCreated, sendPaginated } from '../../../utils/response.js';

/**
 * @swagger
 * /api/clients/search:
 *   get:
 *     summary: Buscar clientes para autocomplete
 *     tags: [Clients]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Término de búsqueda
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Lista de clientes encontrados
 */
export const searchClients = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { q, limit } = req.query;
  const clients = await clientService.search({
    q: typeof q === 'string' ? q : undefined,
    limit: typeof limit === 'string' ? parseInt(limit, 10) : 10,
  });
  return sendSuccess(res, clients);
});

/**
 * @swagger
 * /api/clients:
 *   get:
 *     summary: Listar clientes
 *     tags: [Clients]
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
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de clientes
 */
export const getClients = [
  validateQuery(clientQueryDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const query = clientQueryDto.parse(req.query);
    const result = await clientService.findAll(query);
    return sendPaginated(res, result.clients, result.meta);
  }),
];

/**
 * @swagger
 * /api/clients/{id}:
 *   get:
 *     summary: Obtener cliente por ID
 *     tags: [Clients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cliente encontrado
 *       404:
 *         description: Cliente no encontrado
 */
export const getClientById = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const client = await clientService.findById(req.params.id);
  return sendSuccess(res, client);
});

/**
 * @swagger
 * /api/clients:
 *   post:
 *     summary: Crear cliente
 *     tags: [Clients]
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
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Cliente creado
 */
export const createClient = [
  validateBody(createClientDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const client = await clientService.create(req.body);
    return sendCreated(res, client);
  }),
];

/**
 * @swagger
 * /api/clients/{id}:
 *   put:
 *     summary: Actualizar cliente
 *     tags: [Clients]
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
 *         description: Cliente actualizado
 */
export const updateClient = [
  validateBody(updateClientDto),
  asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
    const client = await clientService.update(req.params.id, req.body);
    return sendSuccess(res, client, 200, 'Cliente actualizado correctamente');
  }),
];

/**
 * @swagger
 * /api/clients/{id}:
 *   delete:
 *     summary: Eliminar cliente
 *     tags: [Clients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cliente eliminado
 */
export const deleteClient = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  await clientService.delete(req.params.id);
  return sendSuccess(res, null, 200, 'Cliente eliminado correctamente');
});