import ListingPage from "../pages/ListingPage";

const listingPage = new ListingPage();



describe("Listing Management", () => {

    beforeEach(() => {
        cy.fixture("listings").as("listings");
    });

    
it("should create a room-share listing successfully", function () {

    cy.intercept("POST", "**/api/posts").as("createListing");

    // Authenticate
    cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

        cy.loginWithOTP(TEST_EMAIL);

        cy.location("pathname").should("eq", "/");

        // Navigate to listing creation
        listingPage.openMyListings();
        listingPage.clickCreateListing();
        listingPage.selectLookingForRoommate();

        // Enter listing details
        listingPage.enterDescription(this.listings.validRoomShare.content);

        listingPage.enterLocation("Ibadan");
        listingPage.selectLocationSuggestion("Ibadan, Ibadan South West");

        listingPage.enterBudget(this.listings.validRoomShare.budget);

        // Select match question and preferred answer
        listingPage.selectWorkSituation();
        listingPage.selectWorkFromHome();

        // Publish listing
        listingPage.getPublishButton()
            .should("be.enabled");

        listingPage.publishListing();

        // Verify listing creation API
        cy.wait("@createListing").then(({ request, response }) => {

            expect(response.statusCode).to.equal(201);

            expect(request.body).to.include({
                content: this.listings.validRoomShare.content,
                budget: this.listings.validRoomShare.budget,
                currency: "NGN",
                postType: "looking-for-roommate",
                spotsAvailable: 1,
                visibility: "everyone"
            });

            expect(request.body.latitude).to.be.a("number");
            expect(request.body.longitude).to.be.a("number");

        });

        // Verify successful publication
        cy.contains("Post published successfully")
            .should("be.visible");

        // Verify and close post-publication modal
        cy.contains("h3", "Where are you looking?")
            .should("be.visible");

        listingPage.closeWhereLookingModal();

        // Verify redirection to homepage
        cy.location("pathname").should("eq", "/");

    });

});



it("should prevent publishing a listing without a description", function () {

    cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

        cy.loginWithOTP(TEST_EMAIL);

        listingPage.openMyListings();
        listingPage.clickCreateListing();
        listingPage.selectLookingForRoommate();

        // Leave description empty

        listingPage.enterLocation("Ibadan");
        listingPage.selectLocationSuggestion("Ibadan, Ibadan South West");

        listingPage.enterBudget(this.listings.validRoomShare.budget);

        listingPage.selectWorkSituation();
        listingPage.selectWorkFromHome();

        listingPage.getPublishRequirements()
        .should("be.visible")
        .and("contain.text", "Write at least 20 characters of description");

    });

});


it("should prevent publishing a listing with a description shorter than 20 characters", function () {

    cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

        cy.loginWithOTP(TEST_EMAIL);

        listingPage.openMyListings();
        listingPage.clickCreateListing();
        listingPage.selectLookingForRoommate();

        // Enter an invalid short description
        listingPage.enterDescription("Nice room available");

        listingPage.enterLocation("Ibadan");
        listingPage.selectLocationSuggestion("Ibadan, Ibadan South West");

        listingPage.enterBudget(this.listings.validRoomShare.budget);

        listingPage.selectWorkSituation();
        listingPage.selectWorkFromHome();

        listingPage.getPublishRequirements()
        .should("be.visible")
        .and("contain.text", "Write at least 20 characters of description");

    });

});


it("Should prevent publishing a listing with a zero budget", function () {

    cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

        cy.loginWithOTP(TEST_EMAIL);

        listingPage.openMyListings();
        listingPage.clickCreateListing();
        listingPage.selectLookingForRoommate();

        listingPage.enterDescription(this.listings.validRoomShare.content);

        listingPage.enterLocation("Ibadan");
        listingPage.selectLocationSuggestion("Ibadan, Ibadan South West");

        listingPage.enterBudget("0");

        listingPage.selectWorkSituation();
        listingPage.selectWorkFromHome();

        listingPage.getPublishRequirements()
        .should("be.visible")
        .and("contain.text", "Enter your budget");

    });

});


it("should display the newly created post first under Latest Posts", function () {

    cy.intercept("POST", "**/api/posts").as("createListing");

    cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {

        // Authenticate
        cy.loginWithOTP(TEST_EMAIL);

        // Create listing
        listingPage.openMyListings();
        listingPage.clickCreateListing();
        listingPage.selectLookingForRoommate();

        listingPage.enterDescription(this.listings.validRoomShare.content);

        listingPage.enterLocation("Ibadan");
        listingPage.selectLocationSuggestion("Ibadan, Ibadan South West");

        listingPage.enterBudget(this.listings.validRoomShare.budget);

        listingPage.selectWorkSituation();
        listingPage.selectWorkFromHome();

        listingPage.publishListing();

        // Verify listing creation API
        cy.wait("@createListing").then(({ request, response }) => {

            expect(response.statusCode).to.equal(201);

            expect(request.body).to.include({
                content: this.listings.validRoomShare.content,
                budget: this.listings.validRoomShare.budget,
                currency: "NGN",
                postType: "looking-for-roommate",
                spotsAvailable: 1,
                visibility: "everyone"
            });

            expect(request.body.latitude).to.be.a("number");
            expect(request.body.longitude).to.be.a("number");

        });

        // Verify publication modal
        cy.contains("h3", "Where are you looking?")
            .should("be.visible");

        listingPage.closeWhereLookingModal();

        // Verify homepage redirection
        listingPage.getCurrentPath().should("eq", "/");

        // Verify the new listing is first under Latest Posts
        listingPage.getLatestPostCards()
            .first()
            .should("contain.text", this.listings.validRoomShare.content);

    });

});



it("should edit an existing room-share listing successfully", function () {
    cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {
        cy.loginWithOTP(TEST_EMAIL);

        listingPage.openMyListings();

        const originalDescription = this.listings.validRoomShare.content;

        listingPage.openListingActionMenu(originalDescription);
        listingPage.clickEditPost();

        // The existing listing should open in the edit form.
        cy.location("pathname").should("eq", "/create");

        // The existing description should be prefilled.
        cy.get("textarea")
            .should("be.visible")
            .and("have.value", originalDescription);
    });
});


it("should delete an existing room-share listing successfully", function () {
    cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {
        cy.loginWithOTP(TEST_EMAIL);

        const listingDescription = this.listings.validRoomShare.content;

        listingPage.openMyListings();

        listingPage.openListingActionMenu(listingDescription);
        listingPage.clickDeletePost();

        // Verify the listing disappears from My Listings.
        listingPage.getListingCard(listingDescription)
            .should("not.exist");

        // Verify the listing also disappears from the homepage feed.
        cy.visit("/");

        cy.contains("h3", "Latest Posts")
            .parent()
            .parent()
            .find("article.post-card")
            .should("not.contain.text", listingDescription);
    });
});


});
