const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC03 - UI Elements Visibility (Positive) @positive', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await expect(login.username).toBeVisible();
  await expect(login.password).toBeVisible();
  await expect(login.loginBtn).toBeVisible();
});
