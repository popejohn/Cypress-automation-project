import RegisterPage from "../pages/RegisterPage";
import OTPPage from "../pages/OTPPage";
import testUsers from "../fixtures/test-users.json";
import LoginPage from "../pages/LoginPage";
import ProfilePage from "../pages/profilePage";


const registerPage = new RegisterPage();
const otpPage = new OTPPage();
const loginPage = new LoginPage();
const profilePage = new ProfilePage();


describe("Login and Logout", () => {
  
  it("should not allow login with an unregistered email", () => {
  loginPage.open();

  loginPage.enterEmail(testUsers.unregisteredEmail.email);

  loginPage.submitLogin();

  // Verify the exact error message
  cy.contains(
    "No account found with this email. Please check your email or sign up for a new account."
  ).should("be.visible");

  // Confirm the user remains on the login page
  cy.location("pathname").should("eq", "/login");

  // Confirm OTP verification was not displayed
  otpPage.getOTPInputs().should("not.exist");
});


it("should successfully log in with a valid OTP", () => {
  cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

    loginPage.open();

    loginPage.enterEmail(TEST_EMAIL);
    loginPage.submitLogin();

   //Assert that the OTP screen is displayed
      otpPage.getOTPInputs().should("have.length", 6);

      // Pause for OTP retrieval from email
      cy.pause();

      // Assert successful registration
      cy.location("pathname", { timeout: 60000 }).should("eq", "/");
  });  
});


it("Should successfully log out an authenticated user", () => {
  cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

   loginPage.open();

    loginPage.enterEmail(TEST_EMAIL);
    loginPage.submitLogin();

   //Assert that the OTP screen is displayed
      otpPage.getOTPInputs().should("have.length", 6);

      // Pause for OTP retrieval from email
      cy.pause();
    // Confirm successful login
    cy.location("pathname", { timeout: 15000 })
      .should("eq", "/");

    // Navigate to the profile page
    profilePage.openProfilePage();

    // Assert that the profile page is displayed
    cy.location("pathname")
      .should("eq", "/profile");

    // Log out
    profilePage.logout();

    // Confirm redirection to the login page
    cy.location("pathname", { timeout: 15000 })
      .should("eq", "/login");

    // Verify protected profile access is no longer available
    profilePage.open();

    cy.location("pathname", { timeout: 15000 })
      .should("eq", "/login");
  });
});


it("Should maintain an authenticated session after page refresh", () => {
  cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

    // Authenticate the user
    loginPage.open();
    loginPage.enterEmail(TEST_EMAIL);
    loginPage.submitLogin();

      otpPage.getOTPInputs().should("have.length", 6);
      
    // Retrieve OTP manually and enter it
    cy.pause();

    // Confirm successful login
    cy.location("pathname", { timeout: 15000 })
      .should("eq", "/");

    // Refresh the browser
    cy.reload();

    // Navigate to the protected profile page
    profilePage.open();

    // Confirm the authenticated session still exists
    cy.location("pathname")
      .should("eq", "/profile");

    profilePage.getLogoutButton()
      .should("be.visible");
  });
});


})