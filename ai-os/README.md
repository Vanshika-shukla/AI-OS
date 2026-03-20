# 🧠 AI Operating System

A fully local, free multi-agent AI OS built with Node.js, Ollama, BullMQ, ChromaDB, and Puppeteer.

## Prerequisites

- [Node.js 20+](https://nodejs.org)
- [Ollama](https://ollama.ai) running locally (`ollama serve`)
- [Redis](https://redis.io) running locally
- [MongoDB](https://mongodb.com) running locally
- [ChromaDB](https://trychroma.com) running locally (`chroma run`)

## Quick Start

```bash
cd ai-os
npm install

# Pull a model
ollama pull llama3
ollama pull nomic-embed-text   # for embeddings

# Start the server
npm start

# In a separate terminal, start the queue worker
npm run worker
```

Open http://localhost:3000

## Architecture

```
User → server.js → scheduler.service.js → agent.router.js
     → task.queue (BullMQ) → queue.processor.js
     → Agent (chat/coding/research/automation)
     → LLM (Ollama) + Memory (ChromaDB + MongoDB)
     → Response → Frontend
```

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/chat | Send a chat message |
| POST | /api/tasks | Create a task |
| GET  | /api/tasks/:id | Get task status |
| GET  | /api/memory | List memories |
| GET  | /api/memory/search?q= | Search memory |
