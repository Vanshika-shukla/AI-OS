import mongoose from 'mongoose';
import { connectDB } from '../backend/config/db.config.js';
import { Task } from '../database/models/task.model.js';

await connectDB();

await Task.insertMany([
  { input: 'Hello world', agentType: 'chat', status: 'done', result: 'Hi there!' },
  { input: 'Write a Python hello world', agentType: 'coding', status: 'done', result: 'print("Hello, World!")' },
]);

console.log('Seed complete');
await mongoose.disconnect();
