import { schedulerService } from '../services/scheduler.service.js';
import { taskQueue } from '../../queues/task.queue.js';
import { sanitizeInput } from '../utils/helpers.js';

export const taskController = {
  async create(req, res) {
    try {
      const { input, url, outputFile } = req.body;
      if (!input) return res.status(400).json({ error: 'input is required' });

      const result = await schedulerService.schedule({
        input: sanitizeInput(input),
        url,
        outputFile,
      });
      res.status(201).json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async status(req, res) {
    try {
      const job = await taskQueue.getJob(req.params.id);
      if (!job) return res.status(404).json({ error: 'Job not found' });

      const state = await job.getState();
      const result = job.returnvalue || null;

      res.json({ id: job.id, state, result });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
