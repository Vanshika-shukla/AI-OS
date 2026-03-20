import { Queue } from 'bullmq';
import redis from '../backend/config/redis.config.js';

export const agentQueue = new Queue('agents', { connection: redis });
