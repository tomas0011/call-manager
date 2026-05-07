import swaggerJsdoc from 'swagger-jsdoc';
import { config } from './env.js';

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'CallManager API',
      version: '1.0.0',
      description: `
## Sistema de Gestión de Llamadas para Call Center

Este sistema permite:
- ✅ Registro y seguimiento de llamadas
- ✅ Gestión de clientes y tipos de cliente
- ✅ Administración de servicios disponibles
- ✅ Registro de ventas (sells) y cross-sells
- ✅ Historial y trazabilidad de llamadas

### Autenticación
 Actualmente no requiere autenticación (mono-usuario). En futuras versiones se puede agregar JWT.

### Rate Limiting
- Ventana: ${config.rateLimit.windowMs / 1000} segundos
- Máximo: ${config.rateLimit.maxRequests} requests
      `,
      contact: {
        name: 'CallManager Team',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Servidor de desarrollo',
      },
      {
        url: 'https://callmanager-backend.onrender.com',
        description: 'Servidor de producción (Render)',
      },
    ],
    components: {
      schemas: {
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' },
            code: { type: 'string' },
          },
        },
        PaginationParams: {
          type: 'object',
          properties: {
            page: { type: 'integer', default: 1, minimum: 1 },
            limit: { type: 'integer', default: 10, minimum: 1, maximum: 100 },
            sortBy: { type: 'string' },
            sortOrder: { type: 'string', enum: ['asc', 'desc'] },
          },
        },
        PaginationResponse: {
          type: 'object',
          properties: {
            page: { type: 'integer' },
            limit: { type: 'integer' },
            total: { type: 'integer' },
            totalPages: { type: 'integer' },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts', './src/modules/**/controllers/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);

export const swaggerUiOptions = {
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
  },
  customCss: `
    .swagger-ui .topbar { display: none }
    .swagger-ui .info .title { font-size: 2.5em; }
  `,
  customSiteTitle: 'CallManager API',
};