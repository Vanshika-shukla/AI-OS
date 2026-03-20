import { v4 as uuidv4 } from 'uuid';

export const generateId = () => uuidv4();

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function sanitizeInput(str) {
  return String(str).trim().slice(0, 4096);
}
