const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC09 - Blank Username (Negative) @negative', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('', 'Password123');
  await expect(login.errorMsg).toBeVisible();
});
