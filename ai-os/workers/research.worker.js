import { Worker } from 'bullmq';
import redis from '../backend/config/redis.config.js';
import { ResearchAgent } from '../agents/research.agent.js';

const agent = new ResearchAgent();
export const researchWorker = new Worker('research', (job) => agent.run(job.data), { connection: redis });
