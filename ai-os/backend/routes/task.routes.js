import { Router } from 'express';
import { taskController } from '../controllers/task.controller.js';

const router = Router();
router.post('/', taskController.create);
router.get('/:id', taskController.status);
export default router;
