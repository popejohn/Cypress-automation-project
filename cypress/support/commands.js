// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import OTPPage from "../pages/OTPPage";

const loginPage = new LoginPage();
const registerPage = new RegisterPage();
const otpPage = new OTPPage();


Cypress.Commands.add("loginWithOTP", (email, otp) => {
    loginPage.open();
    loginPage.login(email);

    if (otp) {
        otpPage.enterOTP(otp);
    } else {
        cy.pause();
    }
});


Cypress.Commands.add("registerWithOTP", (user, otp) => {
    registerPage.open();
    registerPage.register(user);
    otpPage.enterOTP(otp);
});