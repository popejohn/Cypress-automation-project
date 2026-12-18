# LETSGOHALF — FUNCTIONAL TEST CASES

**Tester:** John Popoola  
**Project:** Cypress Automation Capstone  
**Environment:** Live Web Application  
**Version:** 1.0

## Flow 1 — User Registration and Authentication

### Registration Test Cases

| Test ID | Test Scenario | Test Steps / Data | Expected Result | Priority |
|---|---|---|---|---|
| TC-AUTH-001 | Register with valid details | Enter valid name, email and phone number. Accept terms and submit. | Registration succeeds and OTP verification is displayed. | High |
| TC-AUTH-002 | Register with invalid email | Enter `johnexample.com` and other valid details. Submit. | Invalid email is rejected and registration does not proceed. | High |
| TC-AUTH-003 | Register with invalid phone number | Enter `abc123` as phone number and other valid details. | Invalid phone number is rejected. | High |
| TC-AUTH-004 | Submit empty registration form | Leave all fields empty and attempt submission. | Required field validation prevents registration. | High |
| TC-AUTH-005 | Register without full name | Leave name empty and populate other required fields. | Registration is prevented. | High |
| TC-AUTH-006 | Register without email | Leave email empty and populate other required fields. | Registration is prevented. | High |
| TC-AUTH-007 | Register without phone number | Leave phone number empty and populate other required fields. | Registration is prevented. | High |
| TC-AUTH-008 | Register without accepting terms | Enter valid details but leave terms checkbox unchecked. | Registration is prevented. | High |
| TC-AUTH-009 | Register with whitespace-only name | Enter spaces as full name and other valid details. | Whitespace-only name is rejected. | Medium |
| TC-AUTH-010 | Register with an existing email | Enter an email belonging to an authorized existing test account. | Existing account is handled appropriately without creating a duplicate account. | Medium |

### OTP Verification Test Cases

| Test ID | Test Scenario | Test Steps / Data | Expected Result | Priority |
|---|---|---|---|---|
| TC-AUTH-011 | Verify valid OTP | Enter a valid six-digit OTP. | Verification succeeds and user is redirected to homepage in an authenticated state. | Critical |
| TC-AUTH-012 | Verify incorrect OTP | Enter an incorrect six-digit OTP. | Error message is displayed beneath the OTP inputs. | High |
| TC-AUTH-013 | Verify expired OTP | Enter an expired six-digit OTP. | Expired OTP is rejected and an appropriate error message is displayed. | High |
| TC-AUTH-014 | Enter incomplete OTP | Enter fewer than six digits. | Verification is not automatically triggered. | Medium |
| TC-AUTH-015 | Enter non-numeric OTP | Attempt to enter alphabetic characters. | Invalid characters are rejected or verification is prevented. | Medium |
| TC-AUTH-016 | Resend OTP | Allow the resend countdown to complete and select resend. | OTP request succeeds and the user can attempt verification again. | High |
| TC-AUTH-017 | Verify automatic OTP submission | Enter the sixth OTP digit. | Verification request is automatically triggered. | High |

### Login and Logout Test Cases

| Test ID | Test Scenario | Test Steps / Data | Expected Result | Priority |
|---|---|---|---|---|
| TC-AUTH-018 | Sign in with valid credentials | Enter authorized account details and complete OTP verification. | User is successfully authenticated. | Critical |
| TC-AUTH-019 | Sign out | Authenticate and select the logout option. | Authenticated session is terminated. | High |
| TC-AUTH-020 | Access protected page without authentication | Visit a protected route while unauthenticated. | Unauthorized access is prevented. | High |
| TC-AUTH-021 | Maintain authenticated session after refresh | Authenticate and refresh the application. | User remains authenticated while the session is valid. | High |
| TC-AUTH-022 | Access protected page after logout | Authenticate, log out and navigate to a protected route. | Access is prevented. | High |

## Execution Notes

- Each test case must be independently executable.
- Negative scenarios must verify that the intended operation is prevented.
- API assertions will be included where applicable.
- OTP scenarios may use controlled response stubbing where appropriate.
- Mocked authentication tests must be distinguished from genuine end-to-end authentication tests.
- Exact validation messages will be confirmed during implementation.
- Execution results will be recorded after automation.

## Flow 2 — Listing Creation and Management

To be expanded during Flow 2 implementation.

## Flow 3 — Discovery, Matching and Interest

To be expanded during Flow 3 implementation.

## Stretch Goal — Premium Feature Gating

To be expanded during stretch-goal implementation.