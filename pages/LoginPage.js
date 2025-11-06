class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginBtn = page.getByRole('button', { name: 'Submit' });
    this.successMsg1 = page.locator('.post-title');
    this.successMsg2 = page.locator('.post-content');
    this.errorMsg = page.locator('#error');
    this.logoutLink = page.getByRole('link', { name: /Log out|Logout/i });
  }

  async navigate() {
    await this.page.goto('/');
  }

  async login(user, pass) {
    if (user !== null) await this.username.fill(user);
    if (pass !== null) await this.password.fill(pass);
    await this.loginBtn.click();
  }
}
module.exports = { LoginPage };
