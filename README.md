# OrangeHRM UI and API Automation Framework

A Playwright + TypeScript automation framework for testing the
[OrangeHRM demo application](https://opensource-demo.orangehrmlive.com/) and REST APIs.
The framework combines Page Object Model (POM) for UI automation with reusable API clients,
authentication helpers, JSON templates, and table-style test data.

## Features

### UI Automation

- Playwright Test with TypeScript
- Page Object Model for reusable UI interactions
- OrangeHRM login automation
- PIM employee creation, search, and contact-details updates
- Faker.js generated employee data
- Excel test-data support
- Environment-specific QA and development configuration
- Screenshots, videos, HTML reports, and retry traces
- Chromium, Firefox, and WebKit browser projects
- `test.step()` organized scenarios

### API Automation

- Playwright `APIRequestContext` based REST automation
- Centralized API endpoint registry
- `POST`, `GET`, and custom-header request examples
- JSON payload templates
- Ordered or key-based JSON template replacements
- API chaining examples
- Authentication support for:
  - Disabled or no authentication
  - Bearer tokens
  - Basic authentication
  - OAuth 2.0 client credentials
- OAuth 2.0 token caching with automatic refresh before expiry

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Test and framework language |
| Playwright Test | Browser and API test runner |
| Faker.js | Random employee test data |
| xlsx | Reading Excel test-data files |
| dotenv | Optional environment-variable loading |

## Project Structure

```text
hrm-playwright_ts-Enterprisebdd-framework/
├── src/
│   ├── API/
│   │   └── TestResources/
│   │       └── JsonTemplates/
│   │           ├── Booking.json
│   │           └── token.json
│   ├── UI/
│   │   └── pages/
│   │       ├── base-page/
│   │       │   └── BasePage.ts
│   │       ├── login-page/
│   │       │   └── LoginPage.ts
│   │       └── PIM/
│   │           ├── AddEmployee.ts
│   │           ├── EmployeeContacts.ts
│   │           └── EmployeeSearch.ts
│   ├── configuration/
│   │   └── appsettings.json
│   ├── test-data/
│   │   ├── qa/
│   │   │   ├── ExcelTestData.xlsx
│   │   │   ├── commonData/
│   │   │   │   └── commondata.ts
│   │   │   └── images/
│   │   └── TestResources/
│   │       └── auth/
│   │           └── auth.json
│   └── utils/
│       ├── ApiClient.ts
│       ├── AuthHelper.ts
│       ├── ExcelHelper.ts
│       ├── JsonHelper.ts
│       └── TestDataGenerator.ts
├── tests/
│   ├── API/
│   │   ├── Booking_APIChaining.spec.ts
│   │   ├── Get_BookingDetails.spec.ts
│   │   ├── Post_Booking.spec.ts
│   │   ├── Token.spec.ts
│   │   └── Update_HeaderAPI.spec.ts
│   └── UI/
│       ├── login-module/
│       └── PIM/
├── .env
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm
- Internet access for the public OrangeHRM and REST demo services

## Installation

```bash
npm install
npx playwright install
```

If the framework dependencies are not already present in `package.json`, install the
additional UI/API helpers used by the source files:

```bash
npm install @faker-js/faker xlsx dotenv
npm install --save-dev @types/node
```

## Environment Configuration

Create or update the `.env` file in the project root:

```env
TEST_EXECUTION_ENVIRONMENT=qa

BASE_URL_QA=https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
BASE_URL_DEV=https://opensource-demo-dev.orangehrmlive.com/web/index.php/auth/login

LOGIN_USERNAME=Admin
PASSWORD=admin123

# OAuth 2.0 secret placeholders used by auth.json
REPLACE_ME_USERS_CLIENT_ID=your-client-id
REPLACE_ME_USERS_CLIENT_SECRET=your-client-secret
```

The UI code selects the login URL using `TEST_EXECUTION_ENVIRONMENT`:

- `qa` uses `BASE_URL_QA`
- `dev` uses `BASE_URL_DEV`

The Playwright configuration currently contains commented `dotenv` setup. To load `.env`
automatically, uncomment and enable the setup in `playwright.config.ts`:

```typescript
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });
```

> Never commit real credentials or production secrets. The included credentials are for
> public demo applications.

## API Configuration

API endpoints and authentication settings are defined in:

```text
src/test-data/TestResources/auth/auth.json
```

Example registry entry:

```json
{
  "apis": {
    "Booking": {
      "endpoint": "https://restful-booker.herokuapp.com/booking",
      "auth": {
        "enabled": false
      }
    }
  }
}
```

Supported authentication types:

| Type | Configuration |
|---|---|
| `none` | No authorization header |
| `bearer` | `token` |
| `basic` | `username` and `password` |
| `client_credentials` | `tokenUrl`, `clientId`, `clientSecret`, and optional `scope` |

For client credentials, set secret values in environment variables using names that begin
with `REPLACE_ME`, for example:

```env
REPLACE_ME_USERS_CLIENT_ID=your-client-id
REPLACE_ME_USERS_CLIENT_SECRET=your-client-secret
```

## Running Tests

Run the complete UI and API suite:

```bash
npx playwright test
```

Run all API tests:

```bash
npx playwright test tests/API
```

Run an individual API test:

```bash
npx playwright test tests/API/Post_Booking.spec.ts
npx playwright test tests/API/Get_BookingDetails.spec.ts
npx playwright test tests/API/Token.spec.ts
```

Run all UI tests:

```bash
npx playwright test tests/UI
```

Run a specific UI module:

```bash
npx playwright test tests/UI/login-module
npx playwright test tests/UI/PIM
```

Run one browser project:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run headed UI tests:

```bash
npx playwright test tests/UI --headed
```

Run tests with one worker:

```bash
npx playwright test --workers=1
```

## Test Reports

Open the latest HTML report:

```bash
npx playwright show-report
```

Generated output:

- `playwright-report/` - HTML test report
- `test-results/` - Failure data and Playwright artifacts

The configuration enables:

- HTML reporting
- Traces on the first retry
- Fully parallel test execution
- Two retries in CI
- One worker in CI
- Chromium, Firefox, and WebKit projects

## Writing UI Tests

UI tests use page objects to keep locators and browser actions outside test logic:

```typescript
import { test } from '@playwright/test';
import { LoginPage } from '../../src/UI/pages/login-page/LoginPage';

test('POM login test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.enterUsername();
  await loginPage.enterPassword();
  await loginPage.clickLogin();
  await loginPage.validatePageTitle('OrangeHRM');
});
```

Organize complex UI workflows with `test.step()`:

```typescript
await test.step('Navigate to the login page', async () => {
  await loginPage.navigateToLoginPage();
});
```

## Writing API Tests

Use `ApiClient` for JSON POST requests so endpoint lookup, headers, and authentication are
handled centrally:

```typescript
import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/utils/ApiClient';

test('create booking', async ({ request }) => {
  const apiClient = new ApiClient(request);

  const response = await apiClient.postJson('Booking', {
    firstname: 'John',
    lastname: 'Kerala',
  });

  expect(response.status()).toBe(200);
});
```

The `ApiClient.postJson()` method supports an optional sub-path and extra headers:

```typescript
const response = await apiClient.postJson(
  'Booking',
  requestBody,
  {
    subPath: '100',
    extraHeaders: {
      Cookie: 'token=example-token',
    },
  }
);
```

## JSON Payload Templates

Templates are stored in:

```text
src/API/TestResources/JsonTemplates/
```

Replace `REPLACE_ME` values by property name:

```typescript
const requestBody = JsonHelper.buildPayloadFromTemplate(
  'Booking.json',
  {
    firstname: 'John',
    lastname: 'Kerala',
  },
  { strictNoUnreplaced: true }
);
```

Values can also be replaced in traversal order:

```typescript
const requestBody = JsonHelper.buildPayloadFromTemplate(
  'token.json',
  ['John', 'Kerala'],
  { strictNoUnreplaced: true }
);
```

## Test Data

### Faker Data

`TestDataGenerator.generateEmployeeData()` creates random names and a username:

```typescript
const employeeData = TestDataGenerator.generateEmployeeData();
```

The generated password is currently fixed to `Admin@123` for confirm-password consistency.

### Excel Data

`ExcelHelper` reads a named worksheet and maps each row to a TypeScript interface:

```typescript
const excelHelper = new ExcelHelper(
  'src/test-data/qa/ExcelTestData.xlsx'
);

const employeeIds = excelHelper.getSheetData<EmployeeSearchData>(
  'EmpSearch'
);
```

The first worksheet row is treated as the header row.

### Common Data

Reusable employee personal details are available in:

```text
src/test-data/qa/commonData/commondata.ts
```

## Troubleshooting

### Browsers Are Not Installed

```bash
npx playwright install
```

### Environment Values Are Not Loading

- Confirm `.env` is in the project root.
- Remove spaces around `=` when using `.env` format.
- Set `TEST_EXECUTION_ENVIRONMENT` to `qa` or `dev`.
- Enable `dotenv` loading in `playwright.config.ts` or set values in the terminal.

On Windows PowerShell:

```powershell
$env:TEST_EXECUTION_ENVIRONMENT="qa"
$env:BASE_URL_QA="https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
$env:LOGIN_USERNAME="Admin"
$env:PASSWORD="admin123"
```

### API Authentication Fails

- Confirm `auth.json` contains the correct API key.
- Confirm `enabled`, `type`, and authentication fields are correct.
- Verify placeholder environment-variable names.
- Confirm OAuth 2.0 token and client credentials are valid.
- Check that the target API is available.

### UI Employee Tests Fail

The public OrangeHRM environment can reset data or change behavior. Inspect screenshots,
videos, and traces, re-run the test, and verify that the demo application still contains
the required employee or PIM data.

### API Booking Tests Fail

Public REST demo services may be unavailable or reset. Verify the endpoint response,
booking ID, authentication cookie or token, and network access.
