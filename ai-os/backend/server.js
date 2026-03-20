import app from './app.js';
import { connectDB } from './config/db.config.js';
import env from './config/env.config.js';
import logger from './utils/logger.js';

async function start() {
  await connectDB();
  app.listen(env.port, () => {
    logger.info(`AI-OS server running on http://localhost:${env.port}`);
  });
}

start();
