
import ExplorePage from "../pages/ExplorePage";
import PostDetailsPage from "../pages/PostDetailsPage";
import MatchingPage from "../pages/MatchingPage";

const explorePage = new ExplorePage();
const postDetailsPage = new PostDetailsPage();
const matchingPage = new MatchingPage();

describe("Explore, Match and Express Interest", () => {

    beforeEach(() => {
        cy.env(["TEST_EMAIL"]).then(({ TEST_EMAIL }) => {
            cy.loginWithOTP(TEST_EMAIL);
        });
    });

    it("should filter listings by Roommates category", () => {
        cy.intercept("GET", "**/api/posts*", (req) => {
            if (
                new URL(req.url).searchParams.get("postType") ===
                "looking-for-roommate"
            ) {
                req.alias = "getRoommateListings";
            }
        });

        explorePage.open();
        explorePage.selectCategory("Roommates");

        cy.contains(".tabs-pill .tab-item", "Roommates")
            .should("have.class", "active");

        cy.wait("@getRoommateListings").then(({ request, response }) => {
            const params = new URL(request.url).searchParams;

            expect(response.statusCode).to.equal(200);
            expect(params.get("postType"))
                .to.equal("looking-for-roommate");

            expect(response.body.data).to.be.an("array");

            response.body.data.forEach((listing) => {
                expect(listing.postType)
                    .to.equal("looking-for-roommate");
            });
        });
    });

    it("should filter Roommates listings by location", () => {
        cy.intercept("GET", "**/api/posts*").as("getLocationListings");

        explorePage.open();
        cy.wait("@getLocationListings");

        explorePage.selectCategory("Roommates");

        cy.intercept("GET", "**/api/posts*", (req) => {
            const params = new URL(req.url).searchParams;

            if (
                params.get("postType") === "looking-for-roommate" &&
                params.get("location") === "Lekki"
            ) {
                req.alias = "getFilteredLocationListings";
            }
        });

        explorePage.openLocationModal();
        explorePage.selectLocation("Lekki");

        cy.wait("@getFilteredLocationListings").then(
            ({ request, response }) => {
                const params = new URL(request.url).searchParams;

                expect(response.statusCode).to.equal(200);
                expect(params.get("postType"))
                    .to.equal("looking-for-roommate");
                expect(params.get("location")).to.equal("Lekki");

                expect(response.body.data).to.be.an("array");

                response.body.data.forEach((listing) => {
                    expect(listing.postType)
                        .to.equal("looking-for-roommate");
                    expect(listing.location.toLowerCase())
                .to.include("lekki");
                });
            }
        );
    });

    
it("should filter listings by budget range", () => {
    explorePage.open();

    explorePage.isVerifiedUsersOnlyOff();

    cy.intercept("GET", "**/api/posts*", (req) => {
        const params = new URL(req.url).searchParams;

        if (
            params.get("budgetMin") === "200000" &&
            params.get("budgetMax") === "400000"
        ) {
            req.alias = "getBudgetListings";
        }
    });

    explorePage.selectBudgetRange("200k - 400k");

    cy.wait("@getBudgetListings").then(({ request, response }) => {
        const params = new URL(request.url).searchParams;
    
        expect(response.statusCode).to.equal(200);
        expect(params.get("budgetMin")).to.equal("200000");
        expect(params.get("budgetMax")).to.equal("400000");
        expect(params.get("verifiedOnly")).to.not.equal("true");

        expect(response.body.data).to.be.an("array");
       response.body.data.forEach((listing) => {
    expect(
        listing.budget,
        `Listing budget ${listing.budget} should be between 200000 and 400000`
    ).to.be.within(200000, 400000);
});
    });
});


    it("should sort listings by newest", () => {
        explorePage.open();

        cy.intercept("GET", "**/api/posts*").as("getNewestListings");

        explorePage.selectSortOption("createdAt");

        cy.wait("@getNewestListings").then(({ request, response }) => {
            const params = new URL(request.url).searchParams;

            expect(response.statusCode).to.equal(200);
            expect(params.get("sortBy")).to.equal("createdAt");
            expect(params.get("sortOrder")).to.equal("DESC");

            const listings = response.body.data;

            expect(listings).to.be.an("array");

            for (let i = 0; i < listings.length - 1; i++) {
                expect(
                    new Date(listings[i].createdAt).getTime()
                ).to.be.at.least(
                    new Date(listings[i + 1].createdAt).getTime()
                );
            }
        });
    });

    
it("should sort listings by most liked", () => {
    explorePage.open();

    cy.intercept("GET", "**/api/posts*", (req) => {
        const params = new URL(req.url).searchParams;

        if (params.get("sortBy") === "likesCount") {
            req.alias = "getMostLikedListings";
        }
    });

    explorePage.selectSortOption("likesCount");

    cy.wait("@getMostLikedListings").then(({ request, response }) => {
        const params = new URL(request.url).searchParams;

        expect(response.statusCode).to.equal(200);
        expect(params.get("sortBy")).to.equal("likesCount");
        expect(params.get("sortOrder")).to.equal("DESC");

        const listings = response.body.data;

        expect(listings).to.be.an("array");

        for (let i = 0; i < listings.length - 1; i++) {
            expect(listings[i].likesCount)
                .to.be.at.least(listings[i + 1].likesCount);
        }
    });
});

});