# Playwright Login Automation - 10 Test Cases (JavaScript)

Automated Playwright test suite for: https://practicetestautomation.com/practice-test-login/

## Structure
```
pages/
tests/
playwright.config.js
package.json
TestCases.xlsx
README.md
```

## Install
```bash
npm install
npx playwright install
```

## Run all tests
```bash
npm test
```

## Run a single test
```bash
npx playwright test tests/TC01_valid_login.spec.js
```

## Reports
- Playwright HTML: `npx playwright show-report`
- Allure (optional): ensure Allure CLI is installed, then:
  ```bash
  npm run allure:generate
  npm run allure:open
  ```

## Notes
- Tests are implemented as separate files (one per test case) in `tests/`.
- Tests include simple assertions; selectors are designed to work with the demo site.
- Adjust timeouts or selectors if the site changes.
