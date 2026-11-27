import BasePage from './BasePage.js';
import { waitForVisible } from '../utilities/waits.js';

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.errorMsg = page.locator('.auth_error');
  }

  async gotoLoginPage() {
    await this.navigate('/');
    await waitForVisible(this.loginButton);
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

export default LoginPage;
