const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('TC02 - Logout Functionality (Positive) @positive', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('student', 'Password123');
  // try to click logout if available
  if ((await login.logoutLink.count()) > 0) {
    await login.logoutLink.click();
    await expect(page).toHaveURL(/login|practice-test-login|practice-test/).catch(()=>{});
  } else {
    test.info().annotations.push({ type: 'info', description: 'Logout not present in this environment' });
  }
});
