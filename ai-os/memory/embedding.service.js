import { ollamaGenerate } from '../llm/ollama.client.js';

/**
 * Generate a simple embedding by asking Ollama to produce a numeric vector.
 * For production, swap this with a dedicated embedding model (e.g. nomic-embed-text).
 * @param {string} text
 * @returns {Promise<number[]>}
 */
export async function embed(text) {
  // Use Ollama embeddings endpoint if available
  try {
    const { default: fetch } = await import('node-fetch');
    const { default: env } = await import('../backend/config/env.config.js');

    const res = await fetch(`${env.ollamaBaseUrl}/api/embeddings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'nomic-embed-text', prompt: text }),
    });

    if (res.ok) {
      const data = await res.json();
      return data.embedding || [];
    }
  } catch (_) { /* fallback */ }

  // Fallback: simple hash-based pseudo-embedding (not semantic, for dev only)
  return Array.from({ length: 384 }, (_, i) =>
    Math.sin(text.charCodeAt(i % text.length) * (i + 1))
  );
}
