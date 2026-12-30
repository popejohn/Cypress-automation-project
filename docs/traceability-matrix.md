# LetsGoHalf — Requirements Traceability Matrix

**Prepared by:** John Popoola  
**Version:** 1.0

This matrix links the application's tested requirements to their corresponding test cases, automation specifications and recorded execution results.

## Flow 1 — User Registration and Authentication

| Requirement ID | Requirement | Test Case IDs | Automation Spec | Status |
|---|---|---|---|---|
| REQ-AUTH-001 | Reject invalid email addresses | TC-AUTH-001 | authentication.cy.js | Passed |
| REQ-AUTH-002 | Validate required registration fields | TC-AUTH-002 | authentication.cy.js | Passed |
| REQ-AUTH-003 | Reject invalid phone numbers | TC-AUTH-003 | authentication.cy.js | Failed |
| REQ-AUTH-004 | Require acceptance of terms and conditions | TC-AUTH-004 | authentication.cy.js | Passed |
| REQ-AUTH-005 | Complete registration with valid OTP | TC-AUTH-005 | authentication.cy.js | Failed |
| REQ-AUTH-006 | Reject login attempts from unregistered users | TC-AUTH-006 | loginLogout.cy.js | Passed |
| REQ-AUTH-007 | Allow existing users to sign in using OTP | TC-AUTH-007 | loginLogout.cy.js | Failed |
| REQ-AUTH-008 | Allow authenticated users to sign out | TC-AUTH-008 | loginLogout.cy.js | Failed |
| REQ-AUTH-009 | Prevent access to protected pages after logout | TC-AUTH-008 | loginLogout.cy.js | Failed |
| REQ-AUTH-010 | Maintain authenticated sessions after page refresh | TC-AUTH-009 | loginLogout.cy.js | Failed |
| REQ-OTP-001 | Reject incorrect OTP | TC-OTP-001 | OTPvalidations.cy.js | Passed |
| REQ-OTP-002 | Reject expired OTP | TC-OTP-002 | OTPvalidations.cy.js | Passed |
| REQ-OTP-003 | Validate incomplete OTP input | TC-OTP-003 | OTPvalidations.cy.js | Passed |
| REQ-OTP-004 | Support OTP resend | TC-OTP-004 | OTPvalidations.cy.js | Passed |

## Flow 2 — Listing Creation and Management

| Requirement ID | Requirement | Test Case IDs | Automation Spec | Status |
|---|---|---|---|---|
| REQ-LIST-001 | Create a room-sharing listing | TC-LIST-001 | listings.cy.js | Failed |
| REQ-LIST-002 | Prevent submission with an empty description | TC-LIST-002 | listings.cy.js | Failed |
| REQ-LIST-003 | Validate minimum description length | TC-LIST-003 | listings.cy.js | Failed |
| REQ-LIST-004 | Prevent submission with a zero budget | TC-LIST-004 | listings.cy.js | Failed |
| REQ-LIST-005 | Display a newly created listing under Latest Posts | TC-LIST-005 | listings.cy.js | Failed |
| REQ-LIST-006 | Edit an existing listing | TC-LIST-006 | listings.cy.js | Failed |
| REQ-LIST-007 | Delete an existing listing | TC-LIST-007 | listings.cy.js | Failed |

## Flow 3 — Discovery, Filtering and Sorting

| Requirement ID | Requirement | Test Case IDs | Automation Spec | Status |
|---|---|---|---|---|
| REQ-DISC-001 | Filter listings by Roommates category | TC-DISC-001 | discovery.cy.js | Passed |
| REQ-DISC-002 | Filter Roommates listings by location | TC-DISC-002 | discovery.cy.js | Passed |
| REQ-DISC-003 | Filter listings by budget range | TC-DISC-003 | discovery.cy.js | Failed |
| REQ-DISC-004 | Sort listings by newest | TC-DISC-004 | discovery.cy.js | Passed |
| REQ-DISC-005 | Sort