import { BaseAgent } from './base.agent.js';
import { browserTool } from '../tools/browser.tool.js';
import logger from '../backend/utils/logger.js';

export class ResearchAgent extends BaseAgent {
  constructor() { super('research'); }

  async run(task) {
    // Optionally scrape a URL if provided in task
    let scrapedContent = '';
    if (task.url) {
      logger.info(`[research] Scraping: ${task.url}`);
      scrapedContent = await browserTool.scrape(task.url);
    }

    const enrichedTask = {
      ...task,
      input: scrapedContent
        ? `${task.input}\n\nScraped content:\n${scrapedContent.slice(0, 2000)}`
        : task.input,
    };

    return super.run(enrichedTask);
  }
}
