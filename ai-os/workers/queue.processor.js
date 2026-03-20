import { Worker } from 'bullmq';
import redis from '../backend/config/redis.config.js';
import { ChatAgent } from '../agents/chat.agent.js';
import { CodingAgent } from '../agents/coding.agent.js';
import { ResearchAgent } from '../agents/research.agent.js';
import { AutomationAgent } from '../agents/automation.agent.js';
import { connectDB } from '../backend/config/db.config.js';
import logger from '../backend/utils/logger.js';

// Worker needs its own DB connection — it's a separate process
await connectDB();

const agents = {
  chat: new ChatAgent(),
  coding: new CodingAgent(),
  research: new ResearchAgent(),
  automation: new AutomationAgent(),
};

const worker = new Worker(
  'tasks',
  async (job) => {
    const agent = agents[job.name] || agents.chat;
    logger.info(`Processing job ${job.id} with ${job.name} agent`);
    return agent.run(job.data);
  },
  { connection: redis, concurrency: 4 }
);

worker.on('completed', (job, result) =>
  logger.info(`Job ${job.id} completed`)
);
worker.on('failed', (job, err) =>
  logger.error(`Job ${job?.id} failed: ${err.message}`)
);

logger.info('Queue processor started');
