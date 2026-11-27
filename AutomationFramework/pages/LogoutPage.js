import BasePage from './BasePage.js';

class LogoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.logoutMsg = page.locator('.reg_success');
  }
}

export default LogoutPage;
