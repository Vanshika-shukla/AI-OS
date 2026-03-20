import mongoose from 'mongoose';
import env from './env.config.js';
import logger from '../utils/logger.js';

export async function connectDB() {
  try {
    await mongoose.connect(env.mongoUri);
    logger.info('MongoDB connected');
  } catch (err) {
    logger.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
}
