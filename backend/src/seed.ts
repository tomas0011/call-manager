import mongoose from 'mongoose';
import { config } from './config/env.js';
import { ServiceModel } from './modules/services/schemas/service.schema.js';
import { ClientModel } from './modules/clients/schemas/client.schema.js';
import { ClientTypeModel } from './modules/client-types/schemas/client-type.schema.js';
import { SellModel } from './modules/sells/schemas/sell.schema.js';
import { CrosssellModel } from './modules/crosssells/schemas/crosssell.schema.js';
import { CallModel, CALL_STATES, CALL_REASONS } from './modules/calls/schemas/call.schema.js';
import { CallHistoryModel } from './modules/call-history/schemas/call-history.schema.js';
import { logger } from './config/logger.js';

const seed = async (): Promise<void> => {
  try {
    logger.info('🌱 Iniciando seed de datos...');
    await mongoose.connect(config.mongodbUri);

    await Promise.all([
      ServiceModel.deleteMany({}),
      ClientModel.deleteMany({}),
      ClientTypeModel.deleteMany({}),
      SellModel.deleteMany({}),
      CrosssellModel.deleteMany({}),
      CallModel.deleteMany({}),
      CallHistoryModel.deleteMany({}),
    ]);

    const clientTypes = await ClientTypeModel.insertMany([
      { name: 'Nuevo' },
      { name: 'Recurrente' },
      { name: 'VIP' },
      { name: 'Inactivo' },
    ]);
    logger.info(`✅ ${clientTypes.length} tipos de cliente creados`);

    const services = await ServiceModel.insertMany([
      { name: 'Internet 100Mbps', available: true },
      { name: 'Internet 300Mbps', available: true },
      { name: 'Internet 500Mbps', available: true },
      { name: 'TV Básica', available: true },
      { name: 'TV Premium', available: true },
      { name: 'Teléfono Fijo', available: false },
      { name: 'Paquete Hogar', available: true },
      { name: 'Paquete Negocios', available: true },
      { name: 'Movil 5GB', available: true },
      { name: 'Movil 20GB', available: true },
    ]);
    logger.info(`✅ ${services.length} servicios creados`);

    const clients = await ClientModel.insertMany([
      { name: 'Juan Pérez', phone: '3511234567', email: 'juan@example.com', notes: 'Cliente frecuente' },
      { name: 'María González', phone: '3512345678', email: 'maria@example.com' },
      { name: 'Carlos López', phone: '3513456789', email: 'carlos@example.com', notes: 'VIP' },
      { name: 'Ana Martínez', phone: '3514567890', email: 'ana@example.com' },
      { name: 'Pedro Sánchez', phone: '3515678901', email: 'pedro@example.com' },
      { name: 'Laura Rodríguez', phone: '3516789012', email: 'laura@example.com', notes: 'Prefiere mañana' },
      { name: 'Diego Fernández', phone: '3517890123', email: 'diego@example.com' },
      { name: 'Sofia Castro', phone: '3518901234', email: 'sofia@example.com' },
      { name: 'Martín Torres', phone: '3519012345', email: 'martin@example.com' },
      { name: 'Lucía Herrera', phone: '3520123456', email: 'lucia@example.com' },
    ]);
    logger.info(`✅ ${clients.length} clientes creados`);

    const sells = await SellModel.insertMany([
      { services: [services[0]._id, services[3]._id], notes: 'Paquete básico' },
      { services: [services[1]._id, services[4]._id, services[6]._id] },
      { services: [services[2]._id, services[7]._id], notes: 'Upgrade a premium' },
    ]);
    logger.info(`✅ ${sells.length} ventas creadas`);

    const crosssells = await CrosssellModel.insertMany([
      { services: [services[8]._id], notes: 'Movil adicional' },
      { services: [services[6]._id, services[9]._id], notes: 'Paquete familiar' },
    ]);
    logger.info(`✅ ${crosssells.length} crosssells creados`);

    const calls = await CallModel.insertMany([
      {
        note: 'Cliente interesado en paquete de internet',
        isIn: true,
        clientType: clientTypes[0]._id,
        client: clients[0]._id,
        state: 'completed',
        reason: 'sell',
        sell: sells[0]._id,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        note: 'No interesado en el momento',
        isIn: false,
        clientType: clientTypes[1]._id,
        client: clients[1]._id,
        state: 'completed',
        reason: 'nosell',
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      },
      {
        note: 'Solicitó información sobre TV Premium',
        isIn: true,
        clientType: clientTypes[0]._id,
        client: clients[2]._id,
        state: 'callback',
        reason: 'callback',
        nextCallback: new Date(Date.now() + 24 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        note: 'Cliente tiene dudas sobre velocidad',
        isIn: true,
        clientType: clientTypes[2]._id,
        client: clients[3]._id,
        state: 'in-progress',
        reason: 'info',
        createdAt: new Date(Date.now() - 30 * 60 * 1000),
      },
      {
        note: 'Ya tiene servicios, no puede agregar más',
        isIn: false,
        clientType: clientTypes[3]._id,
        client: clients[4]._id,
        state: 'completed',
        reason: 'nosell',
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      },
      {
        note: 'Problema con facturación',
        isIn: true,
        clientType: clientTypes[1]._id,
        client: clients[5]._id,
        state: 'in-progress',
        reason: 'support',
        createdAt: new Date(Date.now() - 15 * 60 * 1000),
      },
      {
        note: 'Venta realizada con crosssell',
        isIn: true,
        clientType: clientTypes[0]._id,
        client: clients[6]._id,
        state: 'completed',
        reason: 'sell',
        sell: sells[1]._id,
        crosssell: crosssells[0]._id,
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      },
      {
        note: 'Reclamo por servicio',
        isIn: true,
        clientType: clientTypes[1]._id,
        client: clients[7]._id,
        state: 'callback',
        reason: 'complaint',
        nextCallback: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        note: 'Upgrade de paquete',
        isIn: false,
        clientType: clientTypes[2]._id,
        client: clients[8]._id,
        state: 'completed',
        reason: 'sell',
        sell: sells[2]._id,
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      },
      {
        note: 'Pendiente de confirmación',
        isIn: true,
        clientType: clientTypes[0]._id,
        client: clients[9]._id,
        state: 'pending',
        reason: 'info',
        createdAt: new Date(Date.now() - 10 * 60 * 1000),
      },
      {
        note: 'Callback para revisar opciones',
        isIn: false,
        clientType: clientTypes[1]._id,
        client: clients[0]._id,
        state: 'callback',
        reason: 'callback',
        nextCallback: new Date(Date.now() + 4 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      },
      {
        note: 'Llamada de seguimiento',
        isIn: false,
        clientType: clientTypes[0]._id,
        client: clients[2]._id,
        state: 'completed',
        reason: 'sell',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
    ]);
    logger.info(`✅ ${calls.length} llamadas creadas`);

    const histories: { call: mongoose.Types.ObjectId; state: string; note: string; timestamp: Date }[] = [];
    for (const call of calls) {
      histories.push({
        call: call._id,
        state: call.state,
        note: `Estado inicial: ${call.state}`,
        timestamp: call.createdAt,
      });
      if (call.state !== 'pending') {
        histories.push({
          call: call._id,
          state: 'pending',
          note: 'Llamada creada',
          timestamp: new Date(call.createdAt.getTime() - 60000),
        });
      }
    }
    await CallHistoryModel.insertMany(histories);
    logger.info(`✅ ${histories.length} historiales creados`);

    logger.info('🎉 Seed completado exitosamente');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    logger.error('❌ Error en seed:', error);
    process.exit(1);
  }
};

seed();