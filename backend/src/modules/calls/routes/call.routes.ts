import { Router } from 'express';
import * as callController from '../controllers/call.controller.js';

const router = Router();

router.get('/calls/dashboard', callController.getDashboardMetrics);
router.get('/calls/pending-callbacks', callController.getPendingCallbacks);
router.get('/calls', callController.getCalls);
router.get('/calls/:id', callController.getCallById);
router.post('/calls', callController.createCall);
router.put('/calls/:id', callController.updateCall);
router.patch('/calls/:id/state', callController.updateCallState);
router.delete('/calls/:id', callController.deleteCall);

export default router;