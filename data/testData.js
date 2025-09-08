require('dotenv').config();

const testData = {
  validCredentials: {
    username: process.env.LOGIN_USERNAME,
    password: process.env.LOGIN_PASSWORD
  },
  invalidCredentials: {
    username: process.env.INVALID_USERNAME || 'invalid@test.com',
    password: process.env.INVALID_PASSWORD || 'wrongpassword'
  },
  searchQueries: {
    valid: 'Investors',
    invalid: 'abcdefghihgfedcba'
  },
  expectedAssetClasses: [
    'Private Equity',
    'Private Credit', 
    'Real Estate',
    'Infrastructure',
    'Public Markets',
    'Family Offices'
  ],
  urls: {
    login: '/login',
    insights: '/insights',
    explore: '/explore',
    settings: '/account/settings'
  },
  messages: {
    invalidLogin: 'We didn\’t recognize the username or password you entered. Please try again or click here to reset your password',
    searchResults: 'Displaying results for \'Investors\'',
    noSearchResults: 'Your search for \'abcdefghihgfedcba\' did not match any documents.'
  }
};

module.exports = testData;