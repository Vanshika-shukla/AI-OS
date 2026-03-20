export const systemPrompts = {
  chat: `You are a helpful AI assistant. Answer the user's question directly and concisely. Do not explain what you are or describe yourself. Just answer.`,
  coding: `You are an expert software engineer. When asked to write code, write the complete working code immediately. Do not explain what you are going to do — just do it. Use code blocks.`,
  research: `You are a research assistant. Answer the user's question with clear, factual, concise information. Get straight to the point.`,
  automation: `You are an automation expert. When given a task, provide a clear step-by-step plan or script to accomplish it. Be direct and practical.`,
};

export function buildPrompt(role, userMessage, context = '') {
  const system = systemPrompts[role] || systemPrompts.chat;
  // Return structured messages array for proper system/user separation
  const messages = [{ role: 'system', content: system }];
  if (context) {
    messages.push({ role: 'system', content: `Relevant context:\n${context}` });
  }
  messages.push({ role: 'user', content: userMessage });
  return messages;
}
