import BasePage from "./BasePage";

class HomePage extends BasePage {

    open() {
        return this.visit("/");
    }

    getProfileLink() {
        return this.getElement('a[href="/profile"]');
    }

    getCreatePostLink() {
        return this.getElement('a[href="/create"]');
    }
}

export default HomePage;