const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InsightsPage = require('../pages/InsightsPage');
const testData = require('../data/testData');
const logger = require('../utils/logger');

test.describe('User Login Tests', () => {
  let loginPage;
  let insightsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    insightsPage = new InsightsPage(page);
    await loginPage.navigateTo(testData.urls.login);
  });

  test('1.1 - Valid Credentials Login', async ({ page }) => {
    logger.info('Starting valid credentials login test', 'Login Test 1.1');
    
    await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);
    
    // Wait for redirect to insights page
    await page.waitForURL('**/insights');
    expect(page.url()).toContain('/insights');
    
    logger.info('Valid credentials login test completed successfully', 'Login Test 1.1');
  });

  test('1.2 - Invalid Credentials Login', async ({ page }) => {
    logger.info('Starting invalid credentials login test', 'Login Test 1.2');
    
    await loginPage.login(testData.invalidCredentials.username, testData.invalidCredentials.password);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain(testData.messages.invalidLogin);
    
    logger.warn(errorMessage);
    logger.info('Invalid credentials login test completed successfully', 'Login Test 1.2');
  });

  test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await loginPage.takeScreenshot(`failure-${testInfo.title}`);
  }
  });

});