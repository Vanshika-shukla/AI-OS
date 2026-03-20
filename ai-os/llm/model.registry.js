import env from '../backend/config/env.config.js';

// Use DEFAULT_MODEL from .env as the primary model for everything
const defaultModel = env.defaultModel;

export const modelRegistry = {
  llama3:   { name: 'llama3',   strengths: ['chat', 'reasoning'] },
  mistral:  { name: 'mistral',  strengths: ['coding', 'chat'] },
  deepseek: { name: 'deepseek-coder', strengths: ['coding'] },
  phi3:     { name: 'phi3',     strengths: ['chat', 'coding', 'research', 'automation'] },
};

/**
 * Always returns the default model from .env
 * Override per-role only if a specific model is registered for that strength
 * and it differs from the default.
 */
export function selectModel(taskType) {
  // If default model handles this task type, use it
  for (const [, meta] of Object.entries(modelRegistry)) {
    if (meta.name === defaultModel && meta.strengths.includes(taskType)) {
      return defaultModel;
    }
  }
  // Fallback to whatever is set in .env
  return defaultModel;
}
