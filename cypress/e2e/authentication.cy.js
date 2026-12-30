import RegisterPage from "../pages/RegisterPage";
import testUsers from "../fixtures/test-users.json";
import OTPPage from "../pages/OTPPage";

const registerPage = new RegisterPage();
const otpPage = new OTPPage();

describe("Authentication", () => {
  describe("Registration - Field Validation", () => {
    beforeEach(() => {
      registerPage.open();
    });

    it("Should reject an invalid email address", () => {
        cy.env(["TEST_FULL_NAME", "TEST_EMAIL", "TEST_PHONE"])
        .then(({TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {
            registerPage.enterFullName(TEST_FULL_NAME);
            registerPage.enterEmail(testUsers.invalidEmail.email);
            registerPage.enterPhone(TEST_PHONE);
            registerPage.acceptTerms();

            registerPage.submitRegistration();

            // Assertion
            registerPage.getElement(registerPage.selectors.email)
                .should(($input) => {
                    expect($input[0].validity.typeMismatch).to.equal(true);
                });

            cy.location("pathname").should("eq", "/register");
    })
})
 
    it("Should reject submission with empty required fields", () => {
        
        registerPage.submitRegistration();

        // Assertion for required fields
        const requiredFields = [
            registerPage.selectors.fullName,
            registerPage.selectors.email,
            registerPage.selectors.phone
        ];

        requiredFields.forEach((selector) => {
            registerPage.getElement(selector).should(($input) => {
                expect($input[0].validity.valueMissing).to.equal(true);
            });
        });

        cy.location("pathname").should("eq", "/register");
    })

    it("Should reject an invalid phone number", () => {
        cy.env(["TEST_FULL_NAME", "TEST_EMAIL", "TEST_PHONE"])
        .then(({TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {
            registerPage.enterFullName(TEST_FULL_NAME);
            registerPage.enterEmail(TEST_EMAIL);
            registerPage.enterPhone(testUsers.invalidPhone.phone);
            registerPage.acceptTerms();

            registerPage.submitRegistration();

            // Assertion for invalid phone number
            registerPage.getElement(registerPage.selectors.phone).should(($input) => {
                expect($input[0].validity.patternMismatch).to.equal(true);
            });

            cy.location("pathname").should("eq", "/register");
        })
    })

    it("Should display an error when terms and conditions are not accepted", () => {

        cy.env(["TEST_FULL_NAME", "TEST_EMAIL", "TEST_PHONE"])
        .then(({ TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {

        registerPage.enterFullName(TEST_FULL_NAME);
        registerPage.enterEmail(TEST_EMAIL);
        registerPage.enterPhone(TEST_PHONE);

      // Confirm checkbox is unchecked
      registerPage.getElement(registerPage.selectors.terms)
        .should("not.be.checked");

      // Submit without accepting terms
      registerPage.submitRegistration();

      // Assert error message
      cy.contains(
        "You must agree to the Terms of Service and Privacy Policy to continue"
      ).should("be.visible");

      cy.location("pathname").should("eq", "/register");

    });
});
   
  });

  describe("Successful Registration with OTP", () => {
  it("should register a user with a valid OTP", () => {
    cy.env(["TEST_FULL_NAME", "TEST_EMAIL", "TEST_PHONE"])
    .then(({ TEST_FULL_NAME, TEST_EMAIL, TEST_PHONE }) => {

      registerPage.open();

      registerPage.enterFullName(TEST_FULL_NAME);
      registerPage.enterEmail(TEST_EMAIL);
      registerPage.enterPhone(TEST_PHONE);
      registerPage.acceptTerms();
      registerPage.submitRegistration();

      //Assert that the OTP screen is displayed
      otpPage.getOTPInputs().should("have.length", 6);

      // Pause for OTP retrieval from email
      cy.pause();

      // Assert successful registration
      cy.location("pathname", { timeout: 60000 }).should("eq", "/");
    });
  });
});
});