import fetch from 'node-fetch';
import env from '../backend/config/env.config.js';
import logger from '../backend/utils/logger.js';

export async function ollamaGenerate(prompt, model = env.defaultModel) {
  const res = await fetch(`${env.ollamaBaseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, prompt, stream: false }),
    signal: AbortSignal.timeout(300000),
  });
  if (!res.ok) throw new Error(`Ollama generate failed: ${res.status}`);
  const data = await res.json();
  return data.response;
}

export async function ollamaChat(messages, model = env.defaultModel) {
  const res = await fetch(`${env.ollamaBaseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages,
      stream: false,
      options: {
        num_predict: 512,
        temperature: 0.3,
        top_p: 0.85,
        repeat_penalty: 1.1,
      },
    }),
    signal: AbortSignal.timeout(300000),
  });
  if (!res.ok) throw new Error(`Ollama chat failed: ${res.status}`);
  const data = await res.json();
  return data.message?.content || '';
}

export async function ollamaChatStream(messages, onToken, model = env.defaultModel) {
  const res = await fetch(`${env.ollamaBaseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages, stream: true }),
    signal: AbortSignal.timeout(300000),
  });
  if (!res.ok) throw new Error(`Ollama stream failed: ${res.status}`);

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let full = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const lines = decoder.decode(value).split('\n').filter(Boolean);
    for (const line of lines) {
      try {
        const json = JSON.parse(line);
        const token = json.message?.content || '';
        if (token) { full += token; onToken(token); }
      } catch (_) {}
    }
  }

  return full;
}
