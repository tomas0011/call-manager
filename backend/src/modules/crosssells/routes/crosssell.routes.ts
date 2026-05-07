import { Router } from 'express';
import * as crosssellController from '../controllers/crosssell.controller.js';

const router = Router();

router.get('/crosssells', crosssellController.getCrosssells);
router.get('/crosssells/:id', crosssellController.getCrosssellById);
router.post('/crosssells', crosssellController.createCrosssell);
router.put('/crosssells/:id', crosssellController.updateCrosssell);
router.delete('/crosssells/:id', crosssellController.deleteCrosssell);

export default router;