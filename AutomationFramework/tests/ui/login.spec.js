import { test, expect } from '../../fixtures/testSetup.js';
import { registerUIHooks } from '../../fixtures/hooks.js';
import { logger } from '../../utilities/logger.js';
import { takeScreenshot } from '../../utilities/screenshot.js';
import data from '../../testdata/uiData.json';

registerUIHooks(test);

test.describe('Login', () => {
  for (const user of data.loginUsers) {
    test(`${user.testId} Login with ${user.scenario}`, async ({ page, loginPage, searchPage }) => {
      await test.step('Enter credentials and click Login', async () => {
        logger.info(`Logging in with username: ${user.username}`);
        await loginPage.login(user.username, user.password);
      });

      await test.step('Verify login result', async () => {
        if (user.valid) {
          await expect(page).toHaveTitle(data.titles.search);
          await expect(searchPage.welcomeMsg.first()).toHaveText(data.messages.welcome);
          await expect(searchPage.usernameShow).toHaveValue(`Hello ${user.username}!`);
        } else {
          await expect(loginPage.errorMsg).toContainText(data.messages.invalidLogin);
          await expect(page).toHaveTitle(data.titles.login);
          await expect(loginPage.loginButton).toBeEnabled();
        }
        await takeScreenshot(page, 'Login result');
      });
    });
  }

  test('TC_UI_03 Logout after successful login', async ({ page, loginPage, searchPage, logoutPage }) => {
    await test.step('Login with valid user', async () => {
      await loginPage.login(data.validUser.username, data.validUser.password);
      await expect(page).toHaveTitle(data.titles.search);
    });

    await test.step('Click Logout', async () => {
      logger.info('Logging out');
      await searchPage.logout();
    });

    await test.step('Verify logout confirmation', async () => {
      await expect(page).toHaveTitle(data.titles.logout);
      await expect(logoutPage.logoutMsg).toContainText(data.messages.logout);
      await takeScreenshot(page, 'Logout confirmation');
    });
  });
});
