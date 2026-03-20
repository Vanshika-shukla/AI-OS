import puppeteer from 'puppeteer-core';
import logger from '../backend/utils/logger.js';

// Set CHROME_PATH in .env to point to your Chrome/Chromium executable
const CHROME = process.env.CHROME_PATH || 'google-chrome-stable';

const launchOpts = {
  headless: 'new',
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
};

export const browserTool = {
  async scrape(url) {
    let browser;
    try {
      browser = await puppeteer.launch(launchOpts);
      const page = await browser.newPage();
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      return page.evaluate(() => document.body.innerText);
    } catch (err) {
      logger.error(`Scrape failed for ${url}: ${err.message}`);
      return '';
    } finally {
      if (browser) await browser.close();
    }
  },

  async screenshot(url, path) {
    let browser;
    try {
      browser = await puppeteer.launch(launchOpts);
      const page = await browser.newPage();
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
      await page.screenshot({ path, fullPage: true });
      return path;
    } finally {
      if (browser) await browser.close();
    }
  },
};
