import dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT || 3000,
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/ai-os',
  ollamaBaseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
  defaultModel: process.env.DEFAULT_MODEL || 'llama3',
  chromaUrl: process.env.CHROMA_URL || 'http://localhost:8000',
  logLevel: process.env.LOG_LEVEL || 'info',
};
