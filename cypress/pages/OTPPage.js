
import BasePage from "./BasePage";

class OTPPage extends BasePage {
  selectors = {
    otpInputs: 'input[maxlength="6"]'
  };

  getOTPInputs() {
    return this.getElement(this.selectors.otpInputs);
  }

  enterOTP(otp) {
    const digits = String(otp).split("");

    if (digits.length !== 6 || !/^\d{6}$/.test(String(otp))) {
      throw new Error("OTP must contain exactly six digits.");
    }

    return this.getOTPInputs()
      .should("have.length", 6)
      .each(($input, index) => {
        cy.wrap($input).type(digits[index], { log: false });
      });
  }


enterPartialOTP(otp) {
  const digits = String(otp).split("");

  if (!/^\d{1,6}$/.test(String(otp))) {
    throw new Error("OTP must contain between one and six digits.");
  }

  return this.getOTPInputs()
    .should("have.length", 6)
    .each(($input, index) => {
      if (digits[index]) {
        cy.wrap($input).type(digits[index], { log: false });
      }
    });
}

getResendButton(options = {}) {
  return cy.contains("button", /resend/i, options);
}

resendOTP() {
  return this.getResendButton().click();
}

}




export default OTPPage;
