import fs from 'fs';
import path from 'path';

const logDir = path.join(process.cwd(), 'logs');
const logFile = path.join(logDir, 'execution.log');
let testLogs = [];

function write(level, message) {
  const line = `[${new Date().toISOString()}] [${level}] ${message}`;
  console.log(line);
  fs.mkdirSync(logDir, { recursive: true });
  fs.appendFileSync(logFile, line + '\n');
  testLogs.push(line);
}

export const logger = {
  info(message) {
    write('INFO', message);
  },

  error(message) {
    write('ERROR', message);
  },

  clear() {
    testLogs = [];
  },

  async attach(testInfo) {
    await testInfo.attach('Execution Logs', {
      body: testLogs.join('\n'),
      contentType: 'text/plain',
    });
  },
};
