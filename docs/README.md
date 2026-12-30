# Git repository name: Cypress-automation-project# Cypress Automation Project – LetsGoHalf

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

1. **Authentication:** Registration field validation and OTP validation.
2. **Listing Management:** Creating, editing, and deleting listings.
3. **Discovery:** Filtering listings by category, location and budget, and sorting listings.

Some scenarios have known application defects or automation limitations, which are documented in the bug report.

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
└── bug-report.md
```

## Documentation

- Test Plan: `docs/test-plan.md`
- Bug Report: `docs/bug-report.md`

## Notes

- Test credentials and data should be configured through environment variables and fixtures.
- Tests should use test accounts and avoid real transactions or messages.
- Known defects and limitations are documented separately.