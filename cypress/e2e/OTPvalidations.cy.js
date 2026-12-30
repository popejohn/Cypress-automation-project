import OTPPage from "../pages/OTPPage";
import testUsers from "../fixtures/test-users.json";
import RegisterPage from "../pages/RegisterPage";


const registerPage = new RegisterPage();
const otpPage = new OTPPage();

describe('Verify different OTP scenarios', ()=> {

beforeEach(() => {
    registerPage.open();
});


it("should reject an incorrect OTP during registration", () => {
  cy.env([
    "TEST_FULL_NAME",
    "TEST_EMAIL",
    "TEST_PHONE"
  ]).then(({ TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {

    registerPage.enterFullName(TEST_FULL_NAME);
    registerPage.enterEmail(TEST_EMAIL);
    registerPage.enterPhone(TEST_PHONE);
    registerPage.acceptTerms();
    registerPage.submitRegistration();

    // Confirm OTP screen is displayed
    otpPage.getOTPInputs().should("have.length", 6);

    // Enter an incorrect OTP
    otpPage.enterOTP(testUsers.invalidOTP.code);

    // Verify the application rejects the OTP
    cy.contains(/invalid|incorrect|expired/i)
      .should("be.visible");

    // User should remain on the OTP verification screen
    otpPage.getOTPInputs().should("have.length", 6);
  });
});


it("should reject an expired OTP during registration", () => {
  cy.env([
    "TEST_FULL_NAME",
    "TEST_EMAIL",
    "TEST_PHONE"
  ]).then(({ TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {

    registerPage.open();

    registerPage.enterFullName(TEST_FULL_NAME);
    registerPage.enterEmail(TEST_EMAIL);
    registerPage.enterPhone(TEST_PHONE);
    registerPage.acceptTerms();
    registerPage.submitRegistration();

    otpPage.getOTPInputs().should("have.length", 6);

    // Wait until the OTP validity period has elapsed
    cy.wait(61000);

    // Allow time to retrieve the OTP manually
    cy.pause();

    // Enter the expired OTP
    otpPage.enterOTP(testUsers.expiredOTP.code);

    // Verify rejection
    cy.contains(
      "Invalid or expired code. Please try again or request a new one."
    ).should("be.visible");

    otpPage.getOTPInputs().should("have.length", 6);
  });
});


it("Should not verify an incomplete OTP", () => {
  cy.env([
    "TEST_FULL_NAME",
    "TEST_EMAIL",
    "TEST_PHONE"
  ]).then(({ TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {

    registerPage.open();

    registerPage.enterFullName(TEST_FULL_NAME);
    registerPage.enterEmail(TEST_EMAIL);
    registerPage.enterPhone(TEST_PHONE);
    registerPage.acceptTerms();
    registerPage.submitRegistration();

    // Confirm OTP screen is displayed
    otpPage.getOTPInputs().should("have.length", 6);

    // Enter only three digits
    otpPage.enterPartialOTP("123");

    // Confirm only three OTP inputs contain values
    otpPage.getOTPInputs().each(($input, index) => {
      if (index < 3) {
        cy.wrap($input).should("have.value", "123"[index]);
      } else {
        cy.wrap($input).should("have.value", "");
      }
    });

    // Confirm the user remains on the OTP screen
    otpPage.getOTPInputs().should("have.length", 6);

    cy.location("pathname").should("not.eq", "/");
  });
});


it("Should resend OTP successfully", () => {
  cy.env([
    "TEST_FULL_NAME",
    "TEST_EMAIL",
    "TEST_PHONE"
  ]).then(({ TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {

    // Observe the OTP resend API request
    cy.intercept("POST", "**/api/auth/request-otp").as("resendOTP");

    registerPage.open();

    registerPage.enterFullName(TEST_FULL_NAME);
    registerPage.enterEmail(TEST_EMAIL);
    registerPage.enterPhone(TEST_PHONE);
    registerPage.acceptTerms();
    registerPage.submitRegistration();

    // Confirm OTP verification screen
    otpPage.getOTPInputs().should("have.length", 6);

    // Wait for the resend countdown to finish
    otpPage.getResendButton({ timeout: 65000 })
      .should("be.visible")
      .and("be.enabled");

    // Request a new OTP
    otpPage.resendOTP();

    // Verify the resend API request succeeded
    cy.wait("@resendOTP")
      .its("response.statusCode")
      .should("eq", 200);

    // Confirm OTP verification screen remains visible
    otpPage.getOTPInputs().should("have.length", 6);
  });
});


})