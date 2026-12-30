# Cypress Automation Project – LetsGoHalf

**Repository:** Cypress-automation-project  
**Tester:** John Popoola  
**Application:** https://www.letsgohalf.com

## Project Overview

This project contains automated end-to-end tests for the LetsGoHalf web application using Cypress. The tests cover key user journeys, including authentication, listing management, and listing discovery.

## Tools and Technologies

- Cypress 16.6.0
- JavaScript
- Node.js
- Page Object Model (POM)
- Mochawesome
- Chrome Browser

## Project Setup

### Prerequisites

- Node.js installed
- npm installed
- Google Chrome installed

### Installation

Clone the repository:

```bash
git clone [REPOSITORY_URL]
```

Navigate into the project directory:

```bash
cd Cypress-automation-project
```

Install dependencies:

```bash
npm install
```

Create the required environment configuration using the variables expected by `cypress.config.js`.

## Running the Tests

Open Cypress Test Runner:

```bash
npm run cy:open
```

Run all tests in Chrome:

```bash
npm run cy:run
```

Run tests in headed mode:

```bash
npm run cy:headed
```

Run a specific test file:

```bash
npx cypress run --browser chrome --spec "cypress/e2e/OTPvalidations.cy.js"
```

## Test Coverage

The project covers the following areas:

1. **Authentication:** Registration field validation, login and OTP validation.
2. **Listing Management:** Creating, editing and deleting listings.
3. **Discovery:** Filtering listings by category, location and budget, and sorting listings.

Some scenarios have known application defects or automation limitations, which are documented in the project documentation.

## Test Reports

The project uses Mochawesome to generate test reports.

Generate the HTML report after test execution:

```bash
npm run report
```

The generated report is located at:

```text
cypress/reports/index.html
```

## Project Structure

```text
cypress/
├── e2e/          # Test specifications
├── fixtures/     # Test data
├── pages/        # Page Object Model classes
├── support/      # Custom commands and support files
└── reports/      # Test execution reports

docs/
├── README.md
├── test-plan.md
├── test-cases.md
├── bug-report.md
├── traceability-matrix.md
└── project-limitations.md
```

## Documentation

- [Test Plan](test-plan.md)
- [Test Cases](test-cases.md)
- [Bug Reports](bug-report.md)
- [Traceability Matrix](traceability-matrix.md)
- [Project Limitations and Challenges](project-limitations.md)

## Manual OTP Verification

OTP verification is not fully automated in this project.

During registration or login tests that require OTP verification:

1. Cypress runs the test and pauses at the OTP verification screen.
2. The tester opens the email address supplied for the test account.
3. The tester retrieves the OTP sent by LetsGoHalf.
4. The tester manually enters or pastes the OTP into the six OTP input boxes.
5. Cypress resumes execution and verifies the resulting application behaviour.

This manual intervention is intentional because email retrieval and OTP extraction have not been integrated into the automation framework.

**Note:**

- OTP validation scenarios such as incorrect, expired, incomplete and resend OTP are covered separately by automated tests.
- Test credentials and data should be configured through environment variables and fixtures.
- Known defects and limitations are documented separately.