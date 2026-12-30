# LetsGoHalf Cypress Automation Project
## Challenges and Limitations Encountered

During the development and execution of this Cypress automation project, I encountered several challenges that affected test development, execution and overall automation coverage. These challenges provided practical learning experiences and highlighted areas for improvement.

### 1. Element Selector Challenges

One of the major challenges was identifying reliable selectors for elements on the application.

Some elements did not have dedicated test attributes such as `data-cy` or `data-testid`. This made it necessary to inspect the application's HTML structure and use available attributes, CSS classes and text-based selectors.

Some selectors were also difficult to maintain because the application's DOM structure and styling classes could change. In certain tests, Cypress could not locate the expected element using the configured selector.

**Impact:** Some test cases failed because the expected elements could not be identified reliably.

**Learning:** I learned the importance of using stable, unique selectors and the benefits of having developers provide dedicated test attributes for automation.

### 2. Dynamic Elements and DOM Updates

Some parts of the application updated dynamically after user interactions. In a few instances, elements became detached from the DOM while Cypress was interacting with them.

This was particularly challenging when working with forms and elements that triggered page updates or re-rendering.

**Impact:** Some commands failed because the elements Cypress had previously identified were no longer attached to the page.

**Learning:** I gained a better understanding of Cypress retry behaviour, DOM re-rendering and the need to re-query elements after certain interactions.

### 3. Manual OTP Verification

The application uses One-Time Password (OTP) verification during registration and login.

Email retrieval and automatic OTP extraction were not integrated into the Cypress framework. Consequently, some authentication tests required manual intervention.

During these tests, Cypress paused at the OTP verification screen while I retrieved the OTP from the supplied email and manually entered or pasted it into the six OTP input boxes.

**Impact:** Registration and login tests were not completely unattended and required human intervention to proceed.

**Learning:** I understood the challenges of automating email-dependent authentication and the importance of integrating email services or using controlled test environments for fully automated OTP verification.

### 4. Authentication and Test Execution Challenges

Some test scenarios depended on successful authentication before they could proceed.

During execution, certain authentication tests did not reach the expected application page after OTP verification. This affected subsequent actions that depended on a successfully authenticated session.

**Impact:** Some test cases could not complete their intended workflows.

**Learning:** I learned the importance of verifying authentication state, managing test sessions and ensuring that prerequisite conditions are satisfied before executing dependent test scenarios.

### 5. Page Object Model Implementation Challenges

While implementing the Page Object Model (POM), I encountered inconsistencies between some methods called in the test specifications and the methods actually defined in the Page Object classes.

For example, a test referenced a method that was not available under that exact name in its corresponding Page Object.

**Impact:** Some tests failed before reaching the intended application interaction.

**Learning:** I learned the importance of maintaining consistency between test specifications and Page Object methods, as well as checking method definitions when debugging automation failures.

### 6. Browser Connection Instability

During one test execution, Cypress lost its connection to the Chrome browser. This interrupted the execution of subsequent test cases.

**Impact:** Some test scenarios could not be reliably verified during that execution.

**Learning:** I learned that browser and test-runner stability can affect test results and that execution failures should be investigated before being classified as application defects.

### 7. Incomplete Automation Coverage

Although the project covered registration, login, OTP validation, listing management, discovery, filtering and sorting, not every feature in the original capstone scope was fully automated.

Some matching-related interactions and chat initiation scenarios were not completed as end-to-end automated tests.

**Impact:** The project does not provide complete automated coverage of every feature in the application.

**Learning:** I learned to distinguish between completed test coverage, partially automated scenarios and features that still require further work.

---

## Overall Reflection

Working on this project helped me understand that automation testing involves more than writing test scripts. It requires understanding the application, inspecting the DOM, selecting reliable elements, managing test data, handling dynamic behaviour and investigating failures.

Not every failed test represented a defect in the application. Some failures resulted from selector issues, implementation inconsistencies, authentication dependencies or browser instability.

Despite these limitations, the project provided valuable hands-on experience with Cypress, JavaScript, Page Object Model, custom commands, fixtures, environment variables, API interception and automated assertions.

As a developing QA Engineer, I recognise that the project has areas that can be improved. These limitations represent opportunities for further learning and improvement rather than reasons to misrepresent the work completed.