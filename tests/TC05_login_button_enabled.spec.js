const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC05 - Login Button Enabled on Load (Positive) @positive', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await expect(login.loginBtn).toBeEnabled();
});
