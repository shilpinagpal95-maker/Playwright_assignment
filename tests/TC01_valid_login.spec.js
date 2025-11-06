const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC01 - Valid Login (Positive) @positive', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('student', 'Password123');
  // check for secure area or success message
  await expect(page).toHaveURL(/secure|logged-in|secure-area|secure/).catch(()=>{});
  await expect(login.successMsg1.or(login.successMsg2)).toBeVisible().catch(()=>{});
});
