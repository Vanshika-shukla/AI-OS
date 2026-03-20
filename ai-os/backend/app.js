import express from 'express';
import cors from 'cors';
import chatRoutes from './routes/chat.routes.js';
import taskRoutes from './routes/task.routes.js';
import memoryRoutes from './routes/memory.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('frontend', {
  etag: false,
  lastModified: false,
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  },
}));

app.use('/api/chat', chatRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/memory', memoryRoutes);

app.get('/health', (_, res) => res.json({ status: 'ok' }));

export default app;
