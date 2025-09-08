const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InsightsPage = require('../pages/InsightsPage');
const testData = require('../data/testData');
const logger = require('../utils/logger');

test.describe('Search Functionality Tests', () => {
  let loginPage;
  let insightsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    insightsPage = new InsightsPage(page);
    
    // Login and navigate to insights page
    await loginPage.navigateTo(testData.urls.login);
    await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);
    await page.waitForURL('**/insights');
  });

  test('3.1 - Valid Search Query', async ({ page }) => {
    logger.info('Starting valid search query test', 'Search Test 3.1');
    
    await insightsPage.search(testData.searchQueries.valid);
    
    const resultsTitle = await insightsPage.getSearchResultsTitle();
    expect(resultsTitle).toContain(`Displaying results for '${testData.searchQueries.valid}'`);
    
    logger.info('Valid search query test completed successfully', 'Search Test 3.1');
  });

  test('3.2 - No Search Results', async ({ page }) => {
    logger.info('Starting no search results test', 'Search Test 3.2');
    
    await insightsPage.search(testData.searchQueries.invalid);
    
    const noResultsMessage = await insightsPage.getNoResultsMessage();
    expect(noResultsMessage).toContain(`Your search for '${testData.searchQueries.invalid}' did not match any documents`);
    
    logger.info('No search results test completed successfully', 'Search Test 3.2');
  });
});