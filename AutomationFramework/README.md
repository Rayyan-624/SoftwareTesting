# Playwright Automation Framework

Syed Muhammad Rayyan - 23K-0624

Automation framework built with Playwright and JavaScript covering UI and API test automation, running through a CI/CD pipeline with Jenkins and Docker.

| Item | Details |
|---|---|
| UI Application | Adactin Hotel App - https://adactinhotelapp.com/ |
| API Application | User Management API - https://api-testing-postman.vercel.app/api/v1/users |
| Tools | Playwright 1.65, Node.js, Allure, Docker, Jenkins |
| Test Cases | 17 (10 UI + 7 API) |

## Architecture

![Architecture](docs/architecture.png)

## Project Structure

```
AutomationFramework/
├── fixtures/
│   ├── testSetup.js        Page object and API fixtures
│   └── hooks.js            beforeAll, beforeEach, afterEach, afterAll hooks
├── pages/                  Page Object Model classes
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── SearchHotelPage.js
│   ├── SelectHotelPage.js
│   ├── BookHotelPage.js
│   ├── ConfirmationPage.js
│   ├── ItineraryPage.js
│   └── LogoutPage.js
├── testdata/               JSON test data
│   ├── uiData.json
│   ├── apiData.json
│   └── userSchema.json
├── tests/
│   ├── ui/                 UI test suites
│   └── api/                API test suites
├── utilities/
│   ├── logger.js           Execution logs
│   ├── screenshot.js       Screenshot utility
│   ├── waits.js            Common wait utilities
│   ├── apiHelper.js        API request methods
│   └── schemaValidator.js  JSON schema validation
├── docs/architecture.png
├── playwright.config.js
├── Dockerfile
├── .dockerignore
├── Jenkinsfile
└── package.json
```

## Test Cases

| ID | Test Case |
|---|---|
| TC_UI_01 | Login with valid credentials |
| TC_UI_02 | Login with invalid credentials |
| TC_UI_03 | Logout after successful login |
| TC_UI_04 | Search hotel with valid filters |
| TC_UI_05 | Search hotel without selecting location |
| TC_UI_06 | Book hotel and verify order number is generated |
| TC_UI_07 | Book hotel with missing personal details |
| TC_UI_08 | Book hotel with invalid credit card number |
| TC_UI_09 | Cancel booking and accept confirmation popup |
| TC_UI_10 | End to end hotel booking flow |
| TC_API_01 | POST register new user |
| TC_API_02 | POST login with registered user |
| TC_API_03 | GET current user with access token |
| TC_API_04 | PATCH update account details |
| TC_API_05 | PUT replace account details |
| TC_API_06 | DELETE account and verify user is removed |
| TC_API_07 | POST login with invalid credentials |

## Setup

```
cd AutomationFramework
npm ci
npx playwright install
```

## Execution

| Command | Purpose |
|---|---|
| `npx playwright test` | Run all UI and API tests |
| `npx playwright test tests/ui` | Run UI tests |
| `npx playwright test tests/api` | Run API tests |
| `npx playwright show-report` | Open Playwright HTML report |
| `npx allure generate allure-results --clean -o allure-report` | Generate Allure report |
| `npx allure open allure-report` | Open Allure report |

## Docker

```
docker build -t playwright-tests .
docker run playwright-tests
```

## Jenkins Pipeline

1. Install the Git, GitHub, Pipeline, HTML Publisher and Allure plugins in Jenkins.
2. Add Allure Commandline in Manage Jenkins > Tools.
3. Make sure `docker.exe` is on the Jenkins PATH (Manage Jenkins > System > Global properties).
4. Create a Pipeline job (`PlaywrightAutomationFramework`) with Pipeline script from SCM:
   - Repository URL: `https://github.com/Rayyan-624/SoftwareTesting.git`
   - Branch: `*/main`
   - Script Path: `AutomationFramework/Jenkinsfile`
5. Click Build Now. The pipeline checks out the code, builds the Docker image, runs the UI and API tests inside the container, publishes the Allure and Playwright HTML reports and archives screenshots and logs.
6. The pipeline is triggered on GitHub push (webhook) and polls the repository every 2 minutes.
