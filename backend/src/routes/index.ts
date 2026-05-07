import { Router } from 'express';
import serviceRoutes from '../modules/services/routes/service.routes.js';
import clientRoutes from '../modules/clients/routes/client.routes.js';
import clientTypeRoutes from '../modules/client-types/routes/client-type.routes.js';
import sellRoutes from '../modules/sells/routes/sell.routes.js';
import crosssellRoutes from '../modules/crosssells/routes/crosssell.routes.js';
import callRoutes from '../modules/calls/routes/call.routes.js';
import callHistoryRoutes from '../modules/call-history/routes/call-history.routes.js';

const router = Router();

router.use('/', serviceRoutes);
router.use('/', clientRoutes);
router.use('/', clientTypeRoutes);
router.use('/', sellRoutes);
router.use('/', crosssellRoutes);
router.use('/', callRoutes);
router.use('/', callHistoryRoutes);

export default router;