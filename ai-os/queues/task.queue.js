import { Queue } from 'bullmq';
import redis from '../backend/config/redis.config.js';

export const taskQueue = new Queue('tasks', { connection: redis });
