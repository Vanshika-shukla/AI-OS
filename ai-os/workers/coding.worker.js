import { Worker } from 'bullmq';
import redis from '../backend/config/redis.config.js';
import { CodingAgent } from '../agents/coding.agent.js';

const agent = new CodingAgent();
export const codingWorker = new Worker('coding', (job) => agent.run(job.data), { connection: redis });
