# LETSGOHALF — REQUIREMENTS TRACEABILITY MATRIX

**Prepared by:** John Popoola  
**Version:** 1.0

## Flow 1 — User Registration and Authentication

| Requirement ID | Requirement | Test Case IDs | Automation Spec | Status |
|---|---|---|---|---|
| REQ-AUTH-001 | Register using valid name, email and phone number | TC-AUTH-001 | authentication.cy.js | Planned |
| REQ-AUTH-002 | Reject invalid email addresses | TC-AUTH-002 | authentication.cy.js | Planned |
| REQ-AUTH-003 | Reject invalid phone numbers | TC-AUTH-003 | authentication.cy.js | Planned |
| REQ-AUTH-004 | Validate required registration fields | TC-AUTH-004 to 007 | authentication.cy.js | Planned |
| REQ-AUTH-005 | Require acceptance of terms and conditions | TC-AUTH-008 | authentication.cy.js | Planned |
| REQ-AUTH-006 | Handle additional registration edge cases | TC-AUTH-009, 010 | authentication.cy.js | Planned |
| REQ-AUTH-007 | Complete OTP verification successfully | TC-AUTH-011, 017 | authentication.cy.js | Planned |
| REQ-AUTH-008 | Reject incorrect OTP | TC-AUTH-012 | authentication.cy.js | Planned |
| REQ-AUTH-009 | Reject expired OTP | TC-AUTH-013 | authentication.cy.js | Planned |
| REQ-AUTH-010 | Validate OTP input | TC-AUTH-014, 015 | authentication.cy.js | Planned |
| REQ-AUTH-011 | Support OTP resend | TC-AUTH-016 | authentication.cy.js | Planned |
| REQ-AUTH-012 | Allow existing users to sign in | TC-AUTH-018 | authentication.cy.js | Planned |
| REQ-AUTH-013 | Allow authenticated users to sign out | TC-AUTH-019 | authentication.cy.js | Planned |
| REQ-AUTH-014 | Prevent unauthorized access | TC-AUTH-020, 022 | authentication.cy.js | Planned |
| REQ-AUTH-015 | Maintain valid authenticated sessions | TC-AUTH-021 | authentication.cy.js | Planned |

## Flow 2 — Listing Creation and Management

Pending detailed test design.

## Flow 3 — Discovery, Matching and Interest

Pending detailed test design.

## Stretch Goal — Premium Feature Gating

Pending detailed test design.

## Status Definitions

- Planned: Test case designed but not automated.
- Implemented: Automation script written but not yet validated.
- Passed: Automated test executed successfully.
- Failed: Automated test executed with an unsuccessful result.
- Blocked: Execution prevented by an unresolved dependency.
- Deferred: Implementation postponed with documented justification.

## Coverage Metrics

- Requirements coverage = Requirements with implemented automated tests / Total applicable requirements × 100.
- Automation coverage = Automated test cases / Total planned test cases × 100.
- Test pass rate = Passed tests / (Passed tests + Failed tests) × 100.

Metrics will be calculated following implementation and execution. Blocked, skipped and deferred tests will be reported separately.