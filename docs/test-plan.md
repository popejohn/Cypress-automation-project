# LETSGOHALF — CYPRESS AUTOMATION TEST PLAN

**Project:** Cypress Automation Capstone Project  
**Prepared by:** John Popoola  
**Application:** https://www.letsgohalf.com  
**Version:** 1.1  
**Status:** Updated — Reflects Current Project Implementation

## 1. Introduction

LetsGoHalf is a web application designed to help people find compatible roommates and suitable living arrangements. Users can create listings describing what they are looking for, explore listings from other users, filter and sort available listings, answer matching questions, and express interest in potential matches.

This project focuses on testing the functional behaviour and reliability of the LetsGoHalf web application through exploratory testing and Cypress end-to-end automation.

The automation project was developed as part of a Software Testing Growth Track capstone. It uses JavaScript and Cypress to validate important user journeys, identify application defects, and demonstrate practical automation testing techniques.

The testing covers three main areas:

1. User registration and authentication.
2. Listing creation and management.
3. Listing discovery, filtering, matching and expressing interest.

Some scenarios require manual intervention, particularly OTP retrieval and entry. Other scenarios remain partially automated due to application behaviour, test-environment limitations and unresolved issues.

This document describes the intended testing scope, the implemented approach, known limitations and the current execution status.

## 2. Test Objectives

- Validate important user journeys within the LetsGoHalf application.
- Verify positive and negative application behaviour.
- Check form validation and error handling.
- Validate listing creation, discovery and management functionality.
- Verify selected API requests and responses using Cypress intercepts.
- Apply Page Object Model principles to improve test organization and maintainability.
- Use fixtures and reusable commands to reduce code duplication.
- Identify, document and report application defects.
- Maintain traceability between test requirements and executed test scenarios.

## 3. Test Scope

### 3.1 Functional Areas in Scope

**Flow 1 — User Registration and Authentication**

- Registration form validation.
- Empty required fields.
- Invalid email and phone number validation.
- Terms and conditions validation.
- OTP verification.
- Incorrect, expired and incomplete OTP handling.
- OTP resend functionality.
- User sign-in and sign-out.
- Verification of authenticated application behaviour.

**Flow 2 — Listing Creation and Management**

- Opening the listing creation form.
- Selecting listing categories.
- Entering listing descriptions and locations.
- Providing budget information.
- Selecting matching questions and answers.
- Submitting a listing.
- Verifying listing publication and visibility.
- Editing an existing listing.
- Deleting an existing listing.

**Flow 3 — Discovery, Matching and Interest**

- Filtering listings by category.
- Filtering listings by location.
- Filtering listings by budget.
- Combining relevant filters.
- Sorting listings by newest and most liked.
- Exploring listing details.
- Interacting with matching questions.
- Expressing interest in a listing.
- Verifying interest threads and chat initiation.
- Validating selected API requests and responses.

### 3.2 Out of Scope

- Real financial transactions and payment processing.
- Premium subscription purchases.
- Communication with real application users.
- Load and stress testing.
- Penetration testing and security certification.
- Native mobile application testing.
- Full automation of email retrieval and OTP extraction.

### 3.3 Automation Coverage and Known Limitations

The original capstone requirements describe the intended coverage. However, not every scenario was successfully automated.

The following limitations are acknowledged:

- OTP retrieval and entry during registration and authentication require manual intervention.
- OTP validation scenarios are covered separately by automated tests.
- The registration flow did not consistently complete successfully during automation.
- Listing creation and management tests encountered unresolved application and automation issues.
- Editing and deleting listings revealed application behaviour requiring further investigation.
- The budget filter returned results that did not satisfy the selected budget range during testing.
- Most Viewed sorting was not completed.
- The full matching-question sequence was not reliably automated because the application re-rendered elements during interaction.
- Full chat functionality was not verified.

These limitations will be reflected in the test results and defect documentation.

## 4. Test Strategy

The project combines exploratory testing with automated end-to-end functional testing.

The automation framework uses:

- Cypress for browser-based end-to-end testing.
- JavaScript as the programming language.
- Page Object Model (POM) for organizing page interactions.
- Mocha for test organization.
- Chai and Cypress assertions.
- Custom Cypress commands for reusable actions.
- Fixtures for reusable test data.
- Environment variables for sensitive configuration.
- `cy.intercept()` for monitoring selected API requests and responses.
- Mochawesome for HTML test reporting.

Selectors are maintained within Page Objects where practical. Cypress retryability, application state and intercepted network requests are used for synchronization rather than unnecessary fixed-duration waits.

Tests are organized into separate specification files according to functional areas.

### 4.1 OTP Testing Approach

OTP verification is not fully automated.

For registration or login scenarios that require successful OTP verification:

1. Cypress runs the test and pauses at the OTP verification screen.
2. The tester opens the supplied email account.
3. The tester retrieves the OTP received from LetsGoHalf.
4. The tester manually enters or pastes the OTP into the six OTP input boxes.
5. Cypress resumes execution and continues with the remaining assertions.

Email retrieval and OTP extraction have not been integrated into the automation framework.

Incorrect OTP, expired OTP, incomplete OTP and resend OTP scenarios are tested separately through automated validation tests.

## 5. Test Environment and Tools

| Component | Description |
|---|---|
| Application | LetsGoHalf |
| Application URL | https://www.letsgohalf.com |
| Environment | Live web application |
| Operating System | Windows |
| Browser | Google Chrome |
| Automation Tool | Cypress 16.6.0 |
| Programming Language | JavaScript |
| Runtime | Node.js |
| IDE | Visual Studio Code |
| Version Control | Git and GitHub |
| Test Reporting | Mochawesome |
| Test Design | Functional and end-to-end testing |
| Framework Design | Page Object Model |
| CI | Not implemented |

## 6. Test Data Management

- Use authorized test accounts and synthetic user information.
- Store reusable test data in Cypress fixtures.
- Store credentials and sensitive configuration in environment variables.
- Use unique test data where necessary.
- Create and manage only test-owned listings.
- Clean up test-generated records wherever possible.
- Avoid exposing sensitive information in source code and reports.

## 7. Entry Criteria

- The application is accessible.
- Cypress is installed and operational.
- Required test accounts and test data are available.
- Relevant application features have been explored.
- Test scenarios have been identified.
- An authorized OTP testing approach is available where required.

## 8. Exit Criteria

The project will be considered ready for submission when:

- The implemented automation scenarios have been executed and reviewed.
- Meaningful assertions are included in the automated tests.
- Test failures have been investigated and documented.
- Confirmed application defects have been recorded.
- Automation limitations are clearly documented.
- The framework can be installed and executed using the README instructions.
- An HTML execution report is available.
- Test cases and defect reports reflect the actual project implementation.
- The GitHub repository and required documentation are prepared.

Successful execution of every original capstone scenario is not assumed. Outstanding scenarios and known limitations will be reported honestly.

## 9. Risks and Mitigation

| ID | Risk | Mitigation |
|---|---|---|
| RISK-001 | Absence of dedicated automation attributes | Use stable selectors and centralize them within Page Objects. |
| RISK-002 | OTP dependency | Use manual OTP retrieval and entry during applicable tests. |
| RISK-003 | Live application data changes | Use controlled test data and avoid assumptions about unrelated listings. |
| RISK-004 | Network or application instability | Use network aliases, retryable assertions and failure investigation. |
| RISK-005 | Test data pollution | Use test-owned records and clean up where possible. |
| RISK-006 | Exposure of sensitive information | Use environment variables and Git exclusions. |
| RISK-007 | Dynamic page rendering | Use Cypress retryability and appropriate element re-querying. |
| RISK-008 | Limited project completion time | Prioritize mandatory capstone requirements and document incomplete coverage. |

## 10. Test Deliverables

- Cypress automation framework.
- Cypress test specification files.
- Test plan.
- Test case documentation.
- Defect reports.
- README documentation.
- Mochawesome HTML test execution report.
- GitHub repository.
- Demonstration presentation.

## 11. Execution Schedule

| Phase | Activities |
|---|---|
| Phase 1 | Application exploration and test planning. |
| Phase 2 | Cypress framework setup and authentication testing. |
| Phase 3 | Listing creation and management testing. |
| Phase 4 | Discovery, filtering, matching and interest testing. |
| Phase 5 | Regression execution, defect documentation and reporting. |
| Phase 6 | Documentation review and presentation preparation. |

## 12. Test Metrics

The following metrics will be used to assess test execution:

- Total test cases.
- Automated test cases.
- Passed tests.
- Failed tests.
- Skipped tests.
- Test pass rate.
- Functional requirement coverage.
- Defects identified.
- Test execution duration.

Metrics will be based on the relevant test execution results. Incomplete and manually assisted scenarios will be identified separately.

## 13. Test Plan Maintenance

This document will be updated when there are significant changes to the automation scope, application behaviour, testing approach or execution results.

The final version will reflect the actual tests implemented, observed defects, execution outcomes and outstanding limitations of the project.