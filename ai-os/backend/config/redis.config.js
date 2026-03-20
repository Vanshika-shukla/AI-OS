import { Redis } from 'ioredis';
import env from './env.config.js';

const redis = new Redis(env.redisUrl, { maxRetriesPerRequest: null });
export default redis;
