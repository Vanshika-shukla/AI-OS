import mongoose from 'mongoose';

const memorySchema = new mongoose.Schema({
  role:      { type: String, required: true },
  input:     { type: String, required: true },
  output:    { type: String, required: true },
  embedding: { type: [Number], default: [] },
  createdAt: { type: Date, default: Date.now },
});

export const Memory = mongoose.model('Memory', memorySchema);
