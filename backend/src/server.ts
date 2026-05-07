import { createApp } from './app.js';
import { config } from './config/env.js';
import { logger } from './config/logger.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

const start = async (): Promise<void> => {
  try {
    logger.info('🚀 Iniciando CallManager API...');
    logger.info(`   Entorno: ${config.env}`);
    logger.info(`   Puerto: ${config.port}`);

    await connectDatabase();

    const app = createApp();

    const server = app.listen(config.port, () => {
      logger.info(`✅ Servidor escuchando en http://localhost:${config.port}`);
      logger.info(`   Documentación: http://localhost:${config.port}/api-docs`);
    });

    const shutdown = async (signal: string) => {
      logger.info(`📡 Recibida señal ${signal}. Cerrando servidor...`);
      server.close(async () => {
        await disconnectDatabase();
        logger.info('✅ Servidor cerrado');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

  } catch (error) {
    logger.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

start();