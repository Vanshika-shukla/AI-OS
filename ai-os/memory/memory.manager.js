import { Memory } from './memory.schema.js';
import { embed } from './embedding.service.js';
import { vectorStore } from './vector.store.js';
import { generateId } from '../backend/utils/helpers.js';
import logger from '../backend/utils/logger.js';

export const memoryManager = {
  async store({ role, input, output }) {
    const id = generateId();

    try {
      const embedding = await embed(`${input} ${output}`);

      // Persist to MongoDB (non-blocking — don't crash if unavailable)
      try {
        await Memory.create({ role, input, output, embedding });
      } catch (err) {
        logger.warn(`Memory MongoDB store failed: ${err.message}`);
      }

      // Index in vector store (non-blocking)
      try {
        await vectorStore.add(id, embedding, { role }, `${input}\n${output}`);
      } catch (err) {
        logger.warn(`Memory vector store failed: ${err.message}`);
      }
    } catch (err) {
      logger.warn(`Memory store skipped: ${err.message}`);
    }

    return id;
  },

  async search(query, nResults = 3) {
    try {
      const embedding = await embed(query);
      const docs = await vectorStore.query(embedding, nResults);
      return docs.map((content) => ({ content }));
    } catch (err) {
      logger.warn(`Memory search skipped: ${err.message}`);
      return [];
    }
  },

  async getAll(limit = 50) {
    try {
      return await Memory.find().sort({ createdAt: -1 }).limit(limit);
    } catch (err) {
      logger.warn(`Memory getAll failed: ${err.message}`);
      return [];
    }
  },
};
