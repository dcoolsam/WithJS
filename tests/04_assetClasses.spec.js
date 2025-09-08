const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const SettingsPage = require('../pages/SettingsPage');
const testData = require('../data/testData');
const logger = require('../utils/logger');

test.describe('Asset Classes Verification Tests', () => {
  let loginPage;
  let settingsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    settingsPage = new SettingsPage(page);
  });

  test('4.1 - Verify Asset Classes are Checked', async ({ page }) => {
    logger.info('Starting asset classes verification test', 'Asset Classes Test 4.1');
    
    // Login
    await loginPage.navigateTo(testData.urls.login);
    await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);
    
    // Navigate to settings page
    await settingsPage.navigateTo(testData.urls.settings);
    
    // Get checked asset classes
    const checkedAssetClasses = await settingsPage.getCheckedAssetClasses();
    
    // Verify all expected asset classes are checked
    for (const expectedClass of testData.expectedAssetClasses) {
      expect(checkedAssetClasses).toContain(expectedClass);
    }
    
    logger.info('Asset classes verification test completed successfully', 'Asset Classes Test 4.1');
    logger.info(`Verified asset classes: ${checkedAssetClasses.join(', ')}`, 'Asset Classes Test 4.1');
  });
});