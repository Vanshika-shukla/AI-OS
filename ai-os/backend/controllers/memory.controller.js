import { memoryManager } from '../../memory/memory.manager.js';

export const memoryController = {
  async getAll(req, res) {
    try {
      const memories = await memoryManager.getAll(50);
      res.json(memories);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async search(req, res) {
    try {
      const { q } = req.query;
      if (!q) return res.status(400).json({ error: 'q is required' });
      const results = await memoryManager.search(q, 5);
      res.json(results);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
