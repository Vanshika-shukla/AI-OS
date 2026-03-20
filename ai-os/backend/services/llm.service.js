import { runPrompt } from '../../llm/prompt.engine.js';

export const llmService = {
  async generate(role, input, context = '') {
    return runPrompt(role, input, context);
  },
};
