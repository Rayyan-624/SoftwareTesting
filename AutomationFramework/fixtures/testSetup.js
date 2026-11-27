import { test as base } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import SearchHotelPage from '../pages/SearchHotelPage.js';
import SelectHotelPage from '../pages/SelectHotelPage.js';
import BookHotelPage from '../pages/BookHotelPage.js';
import ConfirmationPage from '../pages/ConfirmationPage.js';
import ItineraryPage from '../pages/ItineraryPage.js';
import LogoutPage from '../pages/LogoutPage.js';
import ApiHelper from '../utilities/apiHelper.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  searchPage: async ({ page }, use) => {
    await use(new SearchHotelPage(page));
  },
  selectPage: async ({ page }, use) => {
    await use(new SelectHotelPage(page));
  },
  bookPage: async ({ page }, use) => {
    await use(new BookHotelPage(page));
  },
  confirmPage: async ({ page }, use) => {
    await use(new ConfirmationPage(page));
  },
  itineraryPage: async ({ page }, use) => {
    await use(new ItineraryPage(page));
  },
  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },
  api: async ({ request }, use) => {
    await use(new ApiHelper(request));
  },
});

export { expect } from '@playwright/test';
