const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InsightsPage = require('../pages/InsightsPage');
const ExplorePage = require('../pages/ExplorePage');
const testData = require('../data/testData');
const logger = require('../utils/logger');

test.describe('Navigation and Links Tests', () => {
  let loginPage;
  let insightsPage;
  let explorePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    insightsPage = new InsightsPage(page);
    explorePage = new ExplorePage(page);
    
    // Login before navigation tests
    await loginPage.navigateTo(testData.urls.login);
    await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);
    await page.waitForURL('**/insights');
  });

  test('2.1 - Navigate to Explore page', async ({ page }) => {
    logger.info('Starting navigation to Explore page test', 'Navigation Test 2.1');
    
    await insightsPage.clickExploreLink();
    await page.waitForURL('**/explore');
    
    expect(page.url()).toContain('/explore');
    expect(await explorePage.isLoaded()).toBe(true);
    
    logger.info('Navigation to Explore page test completed successfully', 'Navigation Test 2.1');
  });
});