import { BaseAgent } from './base.agent.js';
import { fileTool } from '../tools/file.tool.js';
import logger from '../backend/utils/logger.js';

export class AutomationAgent extends BaseAgent {
  constructor() { super('automation'); }

  async run(task) {
    const result = await super.run(task);

    // If task requests file output, write it
    if (task.outputFile) {
      logger.info(`[automation] Writing output to ${task.outputFile}`);
      await fileTool.write(task.outputFile, result);
    }

    return result;
  }
}
