import { Router } from 'express';
import * as callHistoryController from '../controllers/call-history.controller.js';

const router = Router();

router.get('/call-history', callHistoryController.getAllHistory);
router.get('/calls/:callId/history', callHistoryController.getCallHistory);

export default router;