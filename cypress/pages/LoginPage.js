import BasePage from "./BasePage";

class LoginPage extends BasePage {

    selectors = {
        email: 'input[type="email"]',
        submitButton: 'button[type="submit"]'
    };

    open() {
        return this.visit("/login");
    }

    enterEmail(email) {
        return this.typeText(this.selectors.email, email);
    }

    submitLogin() {
        return this.clickElement(this.selectors.submitButton);
    }

    login(email) {
        this.enterEmail(email);
        return this.submitLogin();
    }

    getListingCard(description) {
    return cy.contains("article.post-card p", description)
        .closest("article.post-card");
}

openListingActionMenu(description) {
    return this.getListingCard(description)
        .find("button:has(svg.lucide-ellipsis)")
        .click();
}

getEditPostButton() {
    return cy.contains("button", "Edit Post");
}

clickEditPost() {
    return this.getEditPostButton().click();
}
}

export default LoginPage;