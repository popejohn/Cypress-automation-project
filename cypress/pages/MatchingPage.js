
import BasePage from "./BasePage";

class MatchingPage extends BasePage {

    clickStartMatching() {
        return cy.contains("button", "Start Matching").click();
    }

    
getMatchingScore() {
        return cy.get(".space-y-6")
            .contains(/%/)
            .first();
    }


selectFirstAvailableAnswer() {
    return cy.get("div.space-y-3 button")
        .should("have.length.greaterThan", 0)
        .first()
        .click();
}
answerAllQuestions() {
    const answerNextQuestion = () => {
        return cy.get("div.space-y-3 button")
            .first()
            .should("be.visible")
            .click()
            .then(() => {
                cy.get("div.space-y-3 button").then(($buttons) => {
                    if ($buttons.length > 0) {
                        return answerNextQuestion();
                    }

                    return this.getMatchingScore().should("be.visible");
                });
            });
    };

    return answerNextQuestion();
}

    getMatchingScore() {
        return cy.get(".space-y-6")
            .contains(/%/)
            .first();
    }
}

export default MatchingPage;
