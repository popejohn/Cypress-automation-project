# LetsGoHalf — Bug Report Document

## Bug Report 1: Incomplete Phone Number Accepted

| Field | Details |
|---|---|
| Bug ID | BUG-001 |
| Bug Title | Application accepts an incomplete phone number during registration |
| Environment | LetsGoHalf web application, Chrome browser |
| Severity | High |
| Priority | High |
| Preconditions | User is on the registration page. |
| Steps to Reproduce | 1. Open the registration page. 2. Enter the required registration details. 3. Enter an incomplete phone number. 4. Submit the registration form. |
| Expected Result | The application should validate the phone number and prevent registration until a valid phone number is entered. |
| Actual Result | The application accepted an incomplete phone number instead of displaying a validation error. |
| Status | Open |

## Bug Report 2: Budget Filter Returns Listings Outside Selected Range

| Field | Details |
|---|---|
| Bug ID | BUG-002 |
| Bug Title | Budget filter displays listings outside the selected budget range |
| Environment | LetsGoHalf web application, Chrome browser |
| Severity | High |
| Priority | High |
| Preconditions | User is logged in and can access the Explore page. |
| Steps to Reproduce | 1. Open the Explore page. 2. Disable the verified-users-only filter. 3. Select the budget range NGN 200,000–NGN 400,000. 4. Inspect the returned listings and their budgets. |
| Expected Result | Only listings with budgets between NGN 200,000 and NGN 400,000 should be displayed. |
| Actual Result | The API request contained the correct minimum and maximum budget parameters, but the response included listings with budgets outside the selected range. |
| Status | Open |

## Bug Report 3: Edit Listing Action Does Not Open Editing Form

| Field | Details |
|---|---|
| Bug ID | BUG-003 |
| Bug Title | Clicking Edit Post does not open the listing editing form |
| Environment | LetsGoHalf web application, Chrome browser |
| Severity | High |
| Priority | High |
| Preconditions | User is logged in and has an existing listing. |
| Steps to Reproduce | 1. Open My Listings. 2. Locate an existing listing. 3. Open its action menu. 4. Click Edit Post. |
| Expected Result | The application should open the editing form with the existing listing details populated, allowing the user to make changes. |
| Actual Result | Clicking Edit Post did not open the editing form. The application remained on the My Listings page. |
| Status | Open |

## Bug Report 4: Delete Listing Action Does Not Remove Listing

| Field | Details |
|---|---|
| Bug ID | BUG-004 |
| Bug Title | Delete Post action fails to remove an existing listing |
| Environment | LetsGoHalf web application, Chrome browser |
| Severity | High |
| Priority | High |
| Preconditions | User is logged in and has an existing listing. |
| Steps to Reproduce | 1. Open My Listings. 2. Locate an existing listing. 3. Open its action menu. 4. Click Delete Post. 5. Observe the application response and check whether the listing is removed. |
| Expected Result | The application should delete the selected listing, provide appropriate feedback and remove it from the user's listings. |
| Actual Result | A loading spinner appeared, followed by a page refresh. The listing remained available. Network inspection showed a GET request to retrieve the user's listings but no DELETE request. |
| Status | Open |

## Additional Notes

- These reports document issues observed during exploratory or functional testing.
- Cypress automation failures caused by incorrect selectors, missing Page Object methods or browser disconnections are not classified as application defects.
