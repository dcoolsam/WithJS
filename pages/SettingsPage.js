const BasePage = require('./BasePage');

class SettingsPage extends BasePage {
  constructor(page) {
    super(page);
    this.assetClassesSection = '.asset-classes, [data-testid="asset-classes"]';
    this.checkedAssetClasses = 'input[type="checkbox"]:checked + label, .checked';
  }

  async getCheckedAssetClasses() {
    await this.waitForSelector(this.assetClassesSection);
    const elements = await this.page.locator(this.checkedAssetClasses).all();
    const assetClasses = [];
    
    for (const element of elements) {
      const text = await element.textContent();
      if (text && text.trim()) {
        assetClasses.push(text.trim());
      }
    }
    
    return assetClasses;
  }
}

module.exports = SettingsPage;  