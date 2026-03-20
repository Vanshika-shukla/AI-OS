import { Router } from 'express';
import { memoryController } from '../controllers/memory.controller.js';

const router = Router();
router.get('/', memoryController.getAll);
router.get('/search', memoryController.search);
export default router;
