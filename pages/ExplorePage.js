const BasePage = require('./BasePage');

class ExplorePage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = 'h1, .page-title, [data-testid="page-title"]';
  }

  async isLoaded() {
    return this.page.url().includes('/explore');
  }

  async getPageTitle() {
    await this.waitForSelector(this.pageTitle);
    return await this.getText(this.pageTitle);
  }
}

module.exports = ExplorePage;