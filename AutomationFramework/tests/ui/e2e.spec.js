import { test, expect } from '../../fixtures/testSetup.js';
import { registerUIHooks } from '../../fixtures/hooks.js';
import { logger } from '../../utilities/logger.js';
import { takeScreenshot } from '../../utilities/screenshot.js';
import data from '../../testdata/uiData.json';

registerUIHooks(test);

test('TC_UI_10 End to end hotel booking flow', async ({ page, loginPage, searchPage, selectPage, bookPage, confirmPage, itineraryPage, logoutPage }) => {
  let orderNo;

  await test.step('Login', async () => {
    await expect(page).toHaveTitle(data.titles.login);
    await loginPage.login(data.validUser.username, data.validUser.password);
    await expect(searchPage.welcomeMsg.first()).toHaveText(data.messages.welcome);
    await takeScreenshot(page, '01 Login');
  });

  await test.step('Search Hotel', async () => {
    await searchPage.searchHotel(data.search);
    await expect(page).toHaveTitle(data.titles.selectHotel);
    await takeScreenshot(page, '02 Search Hotel');
  });

  await test.step('Select Hotel', async () => {
    await selectPage.selectFirstHotel();
    await expect(page).toHaveTitle(data.titles.bookHotel);
    await takeScreenshot(page, '03 Select Hotel');
  });

  await test.step('Book Hotel', async () => {
    await bookPage.bookHotel(data.booking);
  });

  await test.step('Booking Confirmation', async () => {
    orderNo = await confirmPage.getOrderNumber();
    logger.info(`Order number generated: ${orderNo}`);
    await expect(page).toHaveTitle(data.titles.confirmation);
    await takeScreenshot(page, '04 Booking Confirmation');
  });

  await test.step('Booked Itinerary', async () => {
    await confirmPage.openItinerary();
    await expect(itineraryPage.bookedOrder(orderNo)).toBeVisible();
    await itineraryPage.bookedOrder(orderNo).scrollIntoViewIfNeeded();
    await takeScreenshot(page, '05 Booked Itinerary');
  });

  await test.step('Logout', async () => {
    await itineraryPage.logout();
    await expect(page).toHaveTitle(data.titles.logout);
    await expect(logoutPage.logoutMsg).toContainText(data.messages.logout);
    await takeScreenshot(page, '06 Logout');
  });
});
