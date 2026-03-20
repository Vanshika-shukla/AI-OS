import { Router } from 'express';
import { chatController } from '../controllers/chat.controller.js';

const router = Router();
router.post('/', chatController.send);
router.post('/stream', chatController.stream);
export default router;
