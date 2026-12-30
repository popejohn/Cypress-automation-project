
import BasePage from "./BasePage";

class ProfilePage extends BasePage {
  selectors = {
    profileLink: "a[href='/profile']"
  };

  open(){
    return this.visit("/profile");
  }

  openProfilePage() {
    return this.clickElement(this.selectors.profileLink);
  }

  getLogoutButton() {
    return cy.contains("button", "Log Out");
  }

  logout() {
    return this.getLogoutButton().click();
  }
}

export default ProfilePage;
