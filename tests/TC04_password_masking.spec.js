const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC04 - Password Masking (Positive) @positive', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.password.fill('mypassword');
  const type = await login.password.getAttribute('type');
  await expect(type).toBe('password');
});
