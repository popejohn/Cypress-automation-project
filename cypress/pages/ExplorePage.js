
import BasePage from "./BasePage";

class ExplorePage extends BasePage {
    
selectors = {
    categoryTabs: ".tabs-pill .tab-item",
    sortDropdown: "select",
    locationButton: "button",
    locationSearch: 'input[placeholder="Search for a location..."]'
};

    open() {
        return this.visit("/explore");
    }

    selectCategory(category) {
        return cy.contains(
            this.selectors.categoryTabs,
            category
        ).click();
    }

    selectSortOption(option) {
        return this.getElement(this.selectors.sortDropdown)
            .select(option);
    }

    openLocationModal() {
    return cy.contains("button", "Search locations...").click();
}



selectLocation(location) {
    return cy.contains("h3", "Search Location")
        .parent()
        .parent()
        .contains("button", location)
        .should("be.visible")
        .click();
}


closeLocationModal() {
    return cy.contains("h3", "Search Location")
        .parent()
        .find("button")
        .click();
}

selectBudgetRange(range) {
    return cy.contains("button.filter-chip", range).click();
}

getVerifiedUsersToggle() {
    return cy.get(".card-glass button").filter((index, button) => {
        return button.innerText.includes("Verified Users Only");
    });
}

isVerifiedUsersOnlyOff() {
    return this.getVerifiedUsersToggle()
        .find("div.w-9")
        .should("have.class", "bg-neutral-300");
}


}

export default ExplorePage;
