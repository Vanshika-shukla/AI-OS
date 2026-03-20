import { runPrompt } from '../llm/prompt.engine.js';
import { memoryManager } from '../memory/memory.manager.js';
import logger from '../backend/utils/logger.js';

export class BaseAgent {
  constructor(role) {
    this.role = role;
  }

  async run(task) {
    logger.info(`[${this.role}] Running task: ${task.input}`);

    // Only use memory context if it's clearly relevant (same role)
    let contextText = '';
    try {
      const context = await memoryManager.search(task.input, 2);
      // Filter: only use context entries that share the same role to avoid cross-contamination
      const relevant = context.filter(c =>
        c.content && c.content.toLowerCase().includes(task.input.toLowerCase().slice(0, 20))
      );
      contextText = relevant.map(c => c.content).join('\n');
    } catch (_) {}

    const response = await runPrompt(this.role, task.input, contextText);

    // Store result in memory
    await memoryManager.store({
      role: this.role,
      input: task.input,
      output: response,
    });

    return response;
  }
}
