# LETSGOHALF — CYPRESS AUTOMATION TEST PLAN

**Project:** Cypress Automation Capstone Project  
**Prepared by:** John Popoola  
**Application:** https://www.letsgohalf.com  
**Version:** 1.0  
**Status:** Draft — Living Document

## 1. Introduction

This test plan defines the scope, objectives, approach, resources, risks and acceptance criteria for the end-to-end automation testing of the LetsGoHalf web application.

## 2. Test Objectives

- Validate critical business and user journeys.
- Verify positive and negative application behaviour.
- Validate input requirements and error handling.
- Verify relevant API requests and responses.
- Develop a reliable, maintainable and reusable automation framework.
- Identify, document and report application defects.
- Establish traceability between requirements and automated tests.

## 3. Test Scope

### 3.1 In Scope

**Flow 1 — User Registration and Authentication**

- User registration.
- Required field validation.
- Invalid email and phone number validation.
- OTP verification.
- Invalid and expired OTP handling.
- User sign-in and sign-out.
- Verification of authenticated application state.

**Flow 2 — Listing Creation and Management**

- Creating a listing.
- Required field and budget validation.
- Listing visibility in the feed.
- Editing an existing listing.
- Verification of persisted changes.
- Deleting a listing.

**Flow 3 — Discovery, Matching and Interest**

- Filtering by category, location and budget.
- Sorting by newest, most liked and most viewed.
- Listing details.
- Match questions.
- Expressing interest.
- Interest threads.
- Chat initiation using authorized test accounts.
- API request and response validation.

**Stretch Goal**

- Premium feature gating.
- Upgrade prompt verification.
- Continuous integration using GitHub Actions.

### 3.2 Out of Scope

- Real financial transactions.
- Premium subscription purchases.
- Communication with real application users.
- Load and stress testing.
- Penetration testing.
- Native mobile application testing.

## 4. Test Strategy

The project will combine exploratory testing and automated end-to-end functional testing.

The automation framework will use:

- Page Object Model (POM).
- Mocha test organization.
- Chai and Cypress assertions.
- Cypress custom commands.
- Fixtures and data-driven testing.
- API interception and response stubbing.
- Environment-based credential management.
- Reusable authentication sessions where applicable.
- Independent test execution.
- Automated HTML reporting.

Selectors will prioritize stable semantic attributes, accessible roles, visible text and scoped element identification.

Fixed-duration waits will be avoided. Synchronization will rely on Cypress retryability, application state and intercepted network requests.

## 5. Test Environment and Tools

| Component | Description |
|---|---|
| Application | LetsGoHalf |
| Environment | Live web application |
| Operating system | Windows |
| Primary browser | Google Chrome |
| Automation tool | Cypress |
| Programming language | JavaScript |
| Runtime | Node.js |
| IDE | Visual Studio Code |
| Version control | Git and GitHub |
| Reporting | Mochawesome (planned) |
| CI | GitHub Actions (planned) |

## 6. Test Data Management

- Use authorized test accounts and synthetic user information.
- Store reusable non-sensitive test data in fixtures.
- Store credentials and sensitive configuration securely.
- Generate unique test data where necessary.
- Create and manage only test-owned listings.
- Clean up test-generated records wherever possible.
- Prevent sensitive information from appearing in source code, reports and screenshots.

## 7. Entry Criteria

- Application is accessible.
- Cypress is installed and operational.
- Required test accounts are available.
- Relevant application flows have been explored.
- Test scenarios have been identified for the feature under test.
- An authorized OTP testing strategy has been established for authenticated scenarios.

## 8. Exit Criteria

- All mandatory capstone flows have automated test coverage.
- Automated tests contain meaningful assertions.
- Tests can execute independently.
- Unexpected test failures have been investigated and documented.
- Known application defects have been reported.
- The framework can be installed and executed using the README instructions.
- An HTML execution report has been generated.
- Requirements traceability has been established.
- All mandatory submission deliverables are complete.

## 9. Risks and Mitigation

| ID | Risk | Mitigation |
|---|---|---|
| RISK-001 | Absence of dedicated automation attributes | Use stable semantic selectors centralized within Page Objects. |
| RISK-002 | OTP dependency | Use a tutor-approved test OTP strategy or controlled API stubbing where appropriate. |
| RISK-003 | Live application data changes | Use controlled test-owned data and avoid assumptions about unrelated listings. |
| RISK-004 | Network or application instability | Use network aliases, retryable assertions and documented failure analysis. |
| RISK-005 | Test data pollution | Implement test data cleanup and use unique identifiers. |
| RISK-006 | Exposure of sensitive information | Use environment variables, Git exclusions and sanitized evidence. |
| RISK-007 | Limited project completion time | Prioritize mandatory flows and incrementally develop documentation. |

## 10. Test Deliverables

- Initial and final test plan.
- Exploratory testing documentation.
- Test case documentation.
- Requirements traceability matrix.
- Cypress automation framework.
- Automated test scripts for all mandatory flows.
- HTML test execution report.
- Defect reports and supporting evidence.
- GitHub repository.
- README documentation.
- Demonstration presentation.
- GitHub Actions workflow, if successfully implemented.

## 11. Execution Schedule

| Day | Activities |
|---|---|
| Day 1 | Initial application exploration. |
| Day 2 | Framework setup, initial test planning and authentication automation. |
| Day 3 | Listing creation and management automation. |
| Day 4 | Discovery, matching, interest and stretch-goal automation. |
| Day 5 | Regression testing, reporting, documentation finalization and presentation preparation. |

## 12. Test Metrics

The following metrics will be recorded during execution:

- Total test cases.
- Automated test cases.
- Passed tests.
- Failed tests.
- Skipped tests.
- Test pass rate.
- Requirements coverage.
- Defects identified.
- Test execution duration.

Final values will be populated after test execution.

## 13. Test Plan Maintenance

This document will be updated throughout implementation to reflect verified application behaviour, changes in scope, additional risks, automation decisions and final execution results.