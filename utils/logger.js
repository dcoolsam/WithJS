const fs = require('fs');
const path = require('path');

class Logger {
  constructor() {
    this.logDir = path.join(__dirname, '../logs');
    this.ensureLogDirectory();
    this.logFile = this.createLogFile();
  }

  ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  createLogFile() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `test-run-${timestamp}.log`;
    return path.join(this.logDir, filename);
  }

  log(level, message, testName = '') {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${level}] ${testName ? `[${testName}] ` : ''}${message}\n`;
    
    fs.appendFileSync(this.logFile, logEntry);
    console.log(logEntry.trim());
  }

  info(message, testName) {
    this.log('INFO', message, testName);
  }

  error(message, testName) {
    this.log('ERROR', message, testName);
  }

  warn(message, testName) {
    this.log('WARN', message, testName);
  }
}

module.exports = new Logger();