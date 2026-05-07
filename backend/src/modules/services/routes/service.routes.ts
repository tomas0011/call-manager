import { Router } from 'express';
import * as serviceController from '../controllers/service.controller.js';

const router = Router();

router.get('/services/search', serviceController.searchServices);
router.get('/services/available', serviceController.getAvailableServices);
router.get('/services', serviceController.getServices);
router.get('/services/:id', serviceController.getServiceById);
router.post('/services', serviceController.createService);
router.put('/services/:id', serviceController.updateService);
router.patch('/services/:id/toggle', serviceController.toggleServiceAvailability);
router.delete('/services/:id', serviceController.deleteService);

export default router;