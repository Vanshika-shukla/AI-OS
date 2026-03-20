import { exec } from 'child_process';
import { promisify } from 'util';
import logger from '../backend/utils/logger.js';

const execAsync = promisify(exec);

export const codeTool = {
  /**
   * Execute a shell command safely (sandboxed use only).
   * WARNING: Never pass unsanitized user input here.
   */
  async run(command, cwd = process.cwd()) {
    logger.info(`[codeTool] Running: ${command}`);
    try {
      const { stdout, stderr } = await execAsync(command, { cwd, timeout: 10000 });
      return { stdout, stderr, success: true };
    } catch (err) {
      logger.error(`[codeTool] Error: ${err.message}`);
      return { stdout: '', stderr: err.message, success: false };
    }
  },
};
