import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import expressRateLimit from 'express-rate-limit';

import { config } from './config/env.js';
import { logger } from './config/logger.js';
import { swaggerSpec } from './config/swagger.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middlewares/error-handler.js';
import { requestLogger } from './middlewares/logger.js';
import { generalRateLimiter } from './middlewares/rate-limiter.js';

export const createApp = (): Application => {
  const app = express();

  app.use(helmet({
    contentSecurityPolicy: false,
  }));

  app.use(cors({
    origin: config.corsOrigin,
    credentials: true,
  }));

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  app.use(mongoSanitize());

  if (config.isDevelopment) {
    app.use(morgan('dev'));
  } else {
    app.use(morgan('combined'));
  }

  app.use(requestLogger);

  app.use(generalRateLimiter);

  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      message: 'CallManager API is running',
      timestamp: new Date().toISOString(),
      environment: config.env,
    });
  });

  app.get('/api/wake-up', (_req, res) => {
    logger.info('Wake-up endpoint called');
    res.json({
      success: true,
      message: 'Instance awoken',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'CallManager API',
  }));

  app.use('/api', routes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};