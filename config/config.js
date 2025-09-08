const config = {
  browsers: ['chromium', 'firefox', 'webkit'],
  headless: true,
  screenshots: true,
  videos: false,
  trace: false,
  baseURL: {
    dev: 'https://platform.withintelligence.com',
    qa: 'https://platform.withintelligence.com',
    staging: 'https://platform.withintelligence.com',
    prod: 'https://platform.withintelligence.com'
  },
  timeout: 30000,
  environment: 'qa'
};

export default config;
