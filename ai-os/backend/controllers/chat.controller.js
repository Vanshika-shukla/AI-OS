import { schedulerService } from '../services/scheduler.service.js';
import { sanitizeInput } from '../utils/helpers.js';
import { agentRouterService } from '../services/agent.router.js';
import { ollamaChat } from '../../llm/ollama.client.js';
import { buildPrompt } from '../utils/prompt.templates.js';
import { selectModel } from '../../llm/model.registry.js';
import { memoryManager } from '../../memory/memory.manager.js';

export const chatController = {
  async send(req, res) {
    try {
      const input = sanitizeInput(req.body.message);
      if (!input) return res.status(400).json({ error: 'message is required' });
      const result = await schedulerService.schedule({ input });
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async stream(req, res) {
    try {
      const input = sanitizeInput(req.body.message);
      if (!input) return res.status(400).json({ error: 'message is required' });

      const priorContext = Array.isArray(req.body.history) ? req.body.history : [];

      const role = agentRouterService.route(input);
      const context = await memoryManager.search(input, 3);
      const contextText = context.map((c) => c.content).join('\n');
      const model = selectModel(role);

      // buildPrompt now returns a messages array with proper system/user roles
      const promptMessages = buildPrompt(role, input, contextText);

      // system message first, then prior conversation history, then current user message
      const systemMsg = promptMessages[0]; // { role: 'system', content: ... }
      const userMsg = promptMessages[promptMessages.length - 1]; // { role: 'user', content: input }

      const messages = [
        systemMsg,
        ...priorContext.map(h => ({ role: h.role, content: h.content })),
        userMsg,
      ];

      const response = await ollamaChat(messages, model);

      await memoryManager.store({ role, input, output: response });

      res.json({ response, agentType: role });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
