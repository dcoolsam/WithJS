const BasePage = require('./BasePage');

class InsightsPage extends BasePage {
  constructor(page) {
    super(page);
    this.exploreLink = 'a[href*="explore"], nav a:has-text("Explore")';
    this.searchBox = 'input[type="search"], [data-testid="search"], .search-input';
    this.searchResults = '.search-results, [data-testid="search-results"]';
    this.searchResultsTitle = '.results-title, h1, h2';
    this.noResultsMessage = '.no-results, .empty-state';
  }

  async clickExploreLink() {
    await this.click(this.exploreLink);
  }

  async search(query) {
    await this.click(this.searchBox);
    await this.fill(this.searchBox, query);
    await this.page.keyboard.press('Enter');
  }

  async getSearchResultsTitle() {
    await this.waitForSelector(this.searchResultsTitle);
    return await this.getText(this.searchResultsTitle);
  }

  async getNoResultsMessage() {
    await this.waitForSelector(this.noResultsMessage);
    return await this.getText(this.noResultsMessage);
  }
}

module.exports = InsightsPage;