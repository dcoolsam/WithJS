const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = '[data-testid="login-email"]';
    this.passwordInput = '[data-testid="login-passwordInput"]';
    this.submitButton = '[data-testid="login-submitBtn"]';
    this.errorMessage = '[data-testid="login-errorMessage"]';
    this.cookieAcceptButton = 'button:has-text("Accept All Cookies")';
  }

  async acceptCookies() {
    try {
      if (await this.isVisible(this.cookieAcceptButton)) {
        await this.click(this.cookieAcceptButton);
      }
    } catch (error) {
      // Cookie banner might not be present, continue
    }
  }

  async login(username, password) {
    await this.acceptCookies();
    await this.fill(this.emailInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.submitButton);
    await this.page.waitForLoadState('networkidle');
  }

  async getErrorMessage() {
    await this.waitForSelector(this.errorMessage, { state: 'visible' });
    return await this.getText(this.errorMessage);
  }
}

module.exports = LoginPage;