import { Worker } from 'bullmq';
import redis from '../backend/config/redis.config.js';
import { AutomationAgent } from '../agents/automation.agent.js';

const agent = new AutomationAgent();
export const automationWorker = new Worker('automation', (job) => agent.run(job.data), { connection: redis });
