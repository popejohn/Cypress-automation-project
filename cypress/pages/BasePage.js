class BasePage {

    visit(path = "/") {
        return cy.visit(path);
    }

    getElement(selector, options = {}) {
        return cy.get(selector, options);
    }

    getByText(text) {
        return cy.contains(text);
    }

    clickElement(selector) {
        return this.getElement(selector).click();
    }

    typeText(selector, text, options = {}) {
        return this.getElement(selector)
            .type(text, options);
    }

    clearInput(selector) {
        return this.getElement(selector).clear();
    }

    checkElement(selector) {
        return this.getElement(selector).check();
    }

    uncheckElement(selector) {
        return this.getElement(selector).uncheck();
    }

    selectOption(selector, value) {
        return this.getElement(selector).select(value);
    }

    reloadPage() {
        return cy.reload();
    }

    getCurrentPath() {
        return cy.location("pathname");
    }
}

export default BasePage;