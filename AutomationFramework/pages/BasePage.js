import { waitForPageLoad, waitForUrl } from '../utilities/waits.js';

class BasePage {
  constructor(page) {
    this.page = page;
    this.logoutLink = page.locator('a[href="Logout.php"]');
  }

  async navigate(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async logout() {
    await this.logoutLink.first().click();
    await waitForUrl(this.page, /Logout.php/);
  }

  async acceptAlert(action) {
    let message = '';
    this.page.once('dialog', async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });
    await action();
    return message;
  }

  async waitForFullLoad() {
    await waitForPageLoad(this.page, 'load');
  }
}

export default BasePage;
