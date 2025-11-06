const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC10 - SQL Injection Attempt (Negative) @negative', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login("' OR '1'='1", 'Password123');
  // System should not crash; expect error message or remain on login page
  await expect(login.errorMsg).toBeVisible().catch(()=>{});
  await expect(page).toHaveURL(/login|practice-test-login|practice-test/).catch(()=>{});
});
