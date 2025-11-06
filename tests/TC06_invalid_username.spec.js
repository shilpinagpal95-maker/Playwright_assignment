const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC06 - Invalid Username (Negative) @negative', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('wrongUser', 'Password123');
  await expect(login.errorMsg).toBeVisible();
  await expect(login.errorMsg).toContainText(/invalid/i);
});
