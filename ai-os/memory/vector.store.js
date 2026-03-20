import { ChromaClient } from 'chromadb';
import env from '../backend/config/env.config.js';
import logger from '../backend/utils/logger.js';

const client = new ChromaClient({ path: env.chromaUrl });
let collection;

async function getCollection() {
  if (!collection) {
    collection = await client.getOrCreateCollection({ name: 'ai-os-memory' });
  }
  return collection;
}

export const vectorStore = {
  async add(id, embedding, metadata, document) {
    try {
      const col = await getCollection();
      await col.add({ ids: [id], embeddings: [embedding], metadatas: [metadata], documents: [document] });
    } catch (err) {
      logger.warn(`VectorStore add failed: ${err.message}`);
    }
  },

  async query(embedding, nResults = 3) {
    try {
      const col = await getCollection();
      const results = await col.query({ queryEmbeddings: [embedding], nResults });
      return results.documents[0] || [];
    } catch (err) {
      logger.warn(`VectorStore query failed: ${err.message}`);
      return [];
    }
  },
};
