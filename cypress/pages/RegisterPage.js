import BasePage from "./BasePage";

class RegisterPage extends BasePage {

    selectors = {
        fullName: 'input[placeholder="Enter your name"]',
        email: 'input[type="email"]',
        phone: 'input[placeholder="+1 234 567 8900"]',
        terms: 'input[type="checkbox"]',
        submitButton: 'button[type="submit"]'
    };

    open() {
        return this.visit("/register");
    }

    enterFullName(fullName) {
        return this.typeText(this.selectors.fullName, fullName);
    }

    enterEmail(email) {
        return this.typeText(this.selectors.email, email);
    }

    enterPhone(phone) {
        return this.typeText(this.selectors.phone, phone);
    }

    acceptTerms() {
        return this.checkElement(this.selectors.terms);
    }

    submitRegistration() {
        return this.clickElement(this.selectors.submitButton);
    }

    register(user) {
        this.enterFullName(user.fullName);
        this.enterEmail(user.email);
        this.enterPhone(user.phone);
        this.acceptTerms();

        return this.submitRegistration();
    }
}

export default RegisterPage;