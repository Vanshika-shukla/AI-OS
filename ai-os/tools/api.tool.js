import fetch from 'node-fetch';
import logger from '../backend/utils/logger.js';

export const apiTool = {
  async get(url, headers = {}) {
    try {
      const res = await fetch(url, { headers });
      return res.json();
    } catch (err) {
      logger.error(`[apiTool] GET ${url} failed: ${err.message}`);
      return null;
    }
  },

  async post(url, body, headers = {}) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(body),
      });
      return res.json();
    } catch (err) {
      logger.error(`[apiTool] POST ${url} failed: ${err.message}`);
      return null;
    }
  },
};
