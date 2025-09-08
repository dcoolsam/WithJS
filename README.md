# Test Automation Framework

A simple and efficient test automation framework built with Playwright and JavaScript using the Page Object Model design pattern.

## Project Structure

```
test-automation-framework/
├── tests/              # Test specification files
├── pages/              # Page Object Model classes
├── utils/              # Utility functions and helpers
├── config/             # Configuration files
├── reporting/          # Test reports output
├── logging/            # Test execution logs
├── data/              # Test data and constants
├── screenshots/        # Screenshot captures
├── .env               # Environment variables (credentials)
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Install Playwright browsers:

```bash
npx playwright install
```

### Environment Setup

1. Create a `.env` file in the root directory
2. Add your credentials:

```
LOGIN_USERNAME=your-username@example.com
LOGIN_PASSWORD=your-password
INVALID_USERNAME=invalid@test.com
INVALID_PASSWORD=wrongpassword
```

## Configuration

Edit `config/config.js` to customize:

- **Browsers**: Choose which browsers to run tests on (`chromium`, `firefox`, `webkit`)
- **Headless Mode**: Set to `true` for headless execution, `false` to see browser
- **Environment**: Choose target environment (`dev`, `qa`, `staging`, `prod`)
- **Base URLs**: Configure URLs for different environments

Example configuration:
```javascript
const config = {
  browsers: ['chromium', 'firefox'],
  headless: false,
  environment: 'staging'
};
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests with browser visible:
```bash
npm run test:headed
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run specific test file:
```bash
npx playwright test tests/login.spec.js
```

### Run tests on specific browser:
```bash
npx playwright test --project=chromium
```

## Test Scenarios

### 1. User Login Tests
- **Test 1.1**: Valid credentials login
- **Test 1.2**: Invalid credentials login

### 2. Navigation Tests
- **Test 2.1**: Navigate to Explore page

### 3. Search Functionality Tests
- **Test 3.1**: Valid search query
- **Test 3.2**: No search results

### 4. Asset Classes Tests
- **Test 4.1**: Verify checked asset classes

## Viewing Reports

### HTML Report (Recommended)
```bash
npm run report
```
This opens an interactive HTML report showing:
- Test results summary
- Screenshots of failures
- Test execution timeline
- Detailed logs

### Report Files Location
- HTML reports: `reporting/html-report/`
- JSON results: `reporting/test-results.json`

## Logs

Test execution logs are automatically created for each test run in the `logging/` folder. Logs include:
- Test start/completion timestamps
- Action details (clicks, navigation, etc.)
- Error messages and stack traces
- Screenshot paths for failures

## Screenshots

Failed tests automatically capture screenshots saved in the `screenshots/` folder with timestamps.

## Troubleshooting

### Common Issues

**Tests failing due to selectors not found:**
- Update selectors in page object files under `pages/` folder
- Check if the application UI has changed

**Login tests failing:**
- Verify credentials in `.env` file
- Check if the application login process has changed

**Timeouts:**
- Increase timeout values in `config/config.js`
- Check network connectivity

**Browser issues:**
- Reinstall browsers: `npx playwright install`
- Try running with `--headed` flag to see what's happening

### Getting Help

1. Check the logs in `logging/` folder for detailed error information
2. Run tests with `--headed` flag to see browser actions
3. Use `--debug` flag to step through tests interactively

## Framework Features

- **Page Object Model**: Organized, maintainable page classes
- **Automatic Logging**: Detailed logs for every test run
- **Screenshot on Failure**: Visual debugging for failed tests
- **Cross-browser Testing**: Support for Chromium, Firefox, and Safari
- **Environment Configuration**: Easy switching between dev/staging/prod
- **Secure Credential Management**: Environment variables for sensitive data
- **Rich Reporting**: Interactive HTML reports with timeline and screenshots
