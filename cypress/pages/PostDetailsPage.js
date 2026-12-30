
import BasePage from "./BasePage";

class PostDetailsPage extends BasePage {

    openPost(postId) {
        return this.visit(`/post/${postId}`);
    }

    clickImInterested() {
        return cy.contains("span", "I'm Interested").click();
    }

}

export default PostDetailsPage;
