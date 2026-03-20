import { Worker } from 'bullmq';
import redis from '../backend/config/redis.config.js';
import { ChatAgent } from '../agents/chat.agent.js';

const agent = new ChatAgent();
export const chatWorker = new Worker('chat', (job) => agent.run(job.data), { connection: redis });
