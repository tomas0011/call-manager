import { Router } from 'express';
import * as clientTypeController from '../controllers/client-type.controller.js';

const router = Router();

router.get('/client-types', clientTypeController.getClientTypes);
router.get('/client-types/:id', clientTypeController.getClientTypeById);
router.post('/client-types', clientTypeController.createClientType);
router.put('/client-types/:id', clientTypeController.updateClientType);
router.delete('/client-types/:id', clientTypeController.deleteClientType);

export default router;