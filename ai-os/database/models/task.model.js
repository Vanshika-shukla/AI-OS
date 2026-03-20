import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  input:     { type: String, required: true },
  agentType: { type: String, default: 'chat' },
  jobId:     { type: String },
  status:    { type: String, enum: ['pending', 'running', 'done', 'failed'], default: 'pending' },
  result:    { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const Task = mongoose.model('Task', taskSchema);
