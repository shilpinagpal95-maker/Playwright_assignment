const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC07 - Invalid Password (Negative) @negative', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('student', 'wrongPass');
  await expect(login.errorMsg).toBeVisible();
  await expect(login.errorMsg).toContainText(/invalid/i);
});
