import { taskQueue } from '../../queues/task.queue.js';
import { agentRouterService } from './agent.router.js';
import logger from '../utils/logger.js';

export const schedulerService = {
  /**
   * Accept a user task, determine the agent type, and enqueue it.
   */
  async schedule(taskData) {
    const agentType = agentRouterService.route(taskData.input);
    const job = await taskQueue.add(agentType, { ...taskData, agentType });
    logger.info(`Scheduled job ${job.id} → agent: ${agentType}`);
    return { jobId: job.id, agentType };
  },
};
