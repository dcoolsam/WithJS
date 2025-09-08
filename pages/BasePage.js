const logger = require('../utils/logger');

class BasePage {
  constructor(page) {
    this.page = page;
    this.timeout = 30000;
  }

  async beforeAction(action, element = '') {
    const testName = this.page.url().includes('test') ? 'Test' : '';
    logger.info(`Starting action: ${action} ${element ? `on element: ${element}` : ''}`, testName);
  }

  async afterAction(action, element = '') {
    const testName = this.page.url().includes('test') ? 'Test' : '';
    logger.info(`Completed action: ${action} ${element ? `on element: ${element}` : ''}`, testName);
  }

  async navigateTo(url) {
    await this.beforeAction('Navigate', url);
    try {
      await this.page.goto(url, { waitUntil: 'networkidle' });
      await this.afterAction('Navigate', url);
    } catch (error) {
      logger.error(`Navigation failed to ${url}: ${error.message}`);
      throw error;
    }
  }

  async click(selector) {
    await this.beforeAction('Click', selector);
    try {
      await this.page.click(selector, { timeout: this.timeout });
      await this.afterAction('Click', selector);
    } catch (error) {
      logger.error(`Click failed on ${selector}: ${error.message}`);
      throw error;
    }
  }

  async fill(selector, text) {
    await this.beforeAction('Fill', `${selector} with "${text}"`);
    try {
      await this.page.fill(selector, text, { timeout: this.timeout });
      await this.afterAction('Fill', `${selector} with "${text}"`);
    } catch (error) {
      logger.error(`Fill failed on ${selector}: ${error.message}`);
      throw error;
    }
  }

  async getText(selector) {
    await this.beforeAction('Get Text', selector);
    try {
      const text = await this.page.textContent(selector, { timeout: this.timeout });
      await this.afterAction('Get Text', selector);
      return text;
    } catch (error) {
      logger.error(`Get text failed on ${selector}: ${error.message}`);
      throw error;
    }
  }

  async waitForSelector(selector, options = {}) {
    await this.beforeAction('Wait for element', selector);
    try {
      await this.page.waitForSelector(selector, { timeout: this.timeout, ...options });
      await this.afterAction('Wait for element', selector);
    } catch (error) {
      logger.error(`Wait failed for ${selector}: ${error.message}`);
      throw error;
    }
  }

  async isVisible(selector) {
    try {
      return await this.page.isVisible(selector);
    } catch (error) {
      logger.error(`Visibility check failed for ${selector}: ${error.message}`);
      return false;
    }
  }

  async takeScreenshot(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${name}-${timestamp}.png`;
    const path = `screenshots/${filename}`;
    
    await this.beforeAction('Take Screenshot', filename);
    try {
      await this.page.screenshot({ path, fullPage: true });
      await this.afterAction('Take Screenshot', filename);
      return path;
    } catch (error) {
      logger.error(`Screenshot failed: ${error.message}`);
      throw error;
    }
  }
}

module.exports = BasePage;