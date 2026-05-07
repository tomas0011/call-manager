import { Router } from 'express';
import * as sellController from '../controllers/sell.controller.js';

const router = Router();

router.get('/sells', sellController.getSells);
router.get('/sells/:id', sellController.getSellById);
router.post('/sells', sellController.createSell);
router.put('/sells/:id', sellController.updateSell);
router.delete('/sells/:id', sellController.deleteSell);

export default router;