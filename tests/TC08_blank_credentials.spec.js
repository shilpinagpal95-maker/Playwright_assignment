const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC08 - Blank Credentials (Negative) @negative', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('', '');
  await expect(login.errorMsg).toBeVisible();
});
