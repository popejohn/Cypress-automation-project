
import BasePage from "./BasePage";

class ListingPage extends BasePage {

    selectors = {
        description: "textarea",
        location: 'input[placeholder="e.g. Lekki Phase 1, Lagos"]',
        budget: 'input[placeholder="Enter exact amount"]'
    };

    openMyListings() {
        return this.visit("/my-listings");
    }

    clickCreateListing() {
        return cy.contains("button", "Create Listing").click();
    }

    selectLookingForRoommate() {
        return cy.contains("button", "Looking for Roommate").click();
    }

    enterDescription(description) {
        return this.typeText(this.selectors.description, description);
    }

    enterLocation(location) {
        return this.typeText(this.selectors.location, location);
    }

    selectLocationSuggestion(suggestion) {
        return cy.contains(suggestion).click();
    }

    enterBudget(budget) {
        return this.typeText(this.selectors.budget, String(budget));
    }

    selectWorkSituation() {
        return cy.contains("button", /what's your work situation/i).click();
    }

    selectWorkFromHome() {
        return cy.contains("button", "I work from home").click();
    }

    getPublishButton() {
        return cy.contains("button", "Publish");
    }

    publishListing() {
        return this.getPublishButton().click();
    }

    closeWhereLookingModal() {
        return cy.contains("h3", "Where are you looking?")
            .parent()
            .find("button")
            .click();
    }

    getLatestPostCards() {
        return cy.contains("h3", "Latest Posts")
            .parent()
            .parent()
            .find("article.post-card");
    }

    getEditPostButton() {
    return cy.contains("button", "Edit Post");
}

clickEditPost() {
    return this.getEditPostButton().click();
}

getPostActionMenuButton() {
    return this.getElement("button:has(svg.lucide-ellipsis)");
}

openPostActionMenu() {
    return this.getPostActionMenuButton().click();
}


getDeletePostButton() {
    return cy.contains("button", "Delete Post");
}

clickDeletePost() {
    return this.getDeletePostButton().click();
}


getPublishRequirements() {
    return cy.contains("p", "To publish, please complete:")
        .parent();
}


}

export default ListingPage;
