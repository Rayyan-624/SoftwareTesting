import LoginPage from '../pages/LoginPage.js';
import { logger } from '../utilities/logger.js';
import { attachScreenshotAfterEach } from '../utilities/screenshot.js';

let startTime = 0;

export function registerUIHooks(test) {
  test.beforeAll(async ({ browser }) => {
    logger.info(`Browser launched: ${browser.browserType().name()} ${browser.version()}`);
  });

  test.beforeEach(async ({ page }, testInfo) => {
    logger.clear();
    startTime = Date.now();
    logger.info(`Test started: ${testInfo.title}`);
    await new LoginPage(page).gotoLoginPage();
    logger.info(`Opened application: ${page.url()}`);
  });

  test.afterEach(async ({ page }, testInfo) => {
    logger.info(`Test finished: ${testInfo.title} | Status: ${testInfo.status} | Duration: ${Date.now() - startTime} ms`);
    if (testInfo.status !== testInfo.expectedStatus) {
      logger.error(`Failure: ${testInfo.error ? testInfo.error.message : 'unknown error'}`);
    }
    await attachScreenshotAfterEach(page, testInfo);
    await logger.attach(testInfo);
    await page.close();
  });

  test.afterAll(async ({ browser }) => {
    logger.info(`Closing browser: ${browser.browserType().name()}`);
  });
}

export function registerAPIHooks(test) {
  test.beforeAll(async () => {
    logger.info('API test suite started');
  });

  test.beforeEach(async ({}, testInfo) => {
    logger.clear();
    startTime = Date.now();
    logger.info(`Test started: ${testInfo.title}`);
  });

  test.afterEach(async ({}, testInfo) => {
    logger.info(`Test finished: ${testInfo.title} | Status: ${testInfo.status} | Duration: ${Date.now() - startTime} ms`);
    if (testInfo.status !== testInfo.expectedStatus) {
      logger.error(`Failure: ${testInfo.error ? testInfo.error.message : 'unknown error'}`);
    }
    await logger.attach(testInfo);
  });

  test.afterAll(async () => {
    logger.info('API test suite finished');
  });
}
