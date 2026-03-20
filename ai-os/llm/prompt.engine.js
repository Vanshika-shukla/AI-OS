import { buildPrompt } from '../backend/utils/prompt.templates.js';
import { ollamaChat } from './ollama.client.js';
import { selectModel } from './model.registry.js';

/**
 * Run a prompt through the engine with role-based system prompt + model selection.
 * @param {string} role - agent role
 * @param {string} userMessage
 * @param {string} context - optional memory context
 * @returns {Promise<string>}
 */
export async function runPrompt(role, userMessage, context = '') {
  const model = selectModel(role);
  const messages = buildPrompt(role, userMessage, context);
  return ollamaChat(messages, model);
}
