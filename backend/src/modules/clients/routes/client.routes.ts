import { Router } from 'express';
import * as clientController from '../controllers/client.controller.js';

const router = Router();

router.get('/clients/search', clientController.searchClients);
router.get('/clients', clientController.getClients);
router.get('/clients/:id', clientController.getClientById);
router.post('/clients', clientController.createClient);
router.put('/clients/:id', clientController.updateClient);
router.delete('/clients/:id', clientController.deleteClient);

export default router;