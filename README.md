# Cypress Tutorials

## 2026-04-16: Network Interception & Negative Testing (Today's Session)

### Objective Concepts Covered

#### 1. Network Interception (`cy.intercept`)
- **Purpose**: Monitoring and validating backend API calls without mocking (E2E) or with stubbing.
- **Usage**: Used `cy.intercept('POST', '**/auth/login')` to capture authentication requests.
- **Verification**: Leveraged `cy.wait('@alias')` and `.then()` to perform deep assertions on the `interception.response` object.

#### 2. Negative Path Testing
- **Invalid Login**: Validated that the system correctly handles incorrect credentials by checking for a `401 Unauthorized` status code and a visible error message.
- **Forgot Password**: Tested the end-to-end flow of password resets, ensuring the correct API endpoint is triggered and success messages are displayed.

#### 3. Robust Test Sequencing
- **The "Wait-First" Pattern**: Learned that `cy.wait()` should occur immediately after the action (like a click) but *before* UI assertions. This prevents "race conditions" where Cypress checks for an element before the server has responded.
- **Status Code Assertions**: Ensured tests fail explicitly if the backend returns an unexpected error code, making debugging much faster.

#### 4. Pattern Matching & Globbing
- **Dynamic Matching**: Used `**` glob patterns in intercepts (e.g., `**${auth_values.login_endpoint}`) to ensure robust matching even if the base URL or index path changes.

#### 5. Environment & Performance
- **Timeout Management**: Updated `defaultCommandTimeout` in `cypress.config.js` to **10,000ms** to account for potential latency in the demo environment.

---

## 2026-04-07: Advanced Cypress Fundamentals & Data Decoupling

### Objective Concepts Covered

#### 1. E2E Authentication Flows
Implementation of end-to-end tests for the **OrangeHRM** demo application. Focus was on validating successful navigation and login functionality without mocking backend services.

#### 2. Data Decoupling with Fixtures
- **Why?** To separate "what" to test (test logic) from "how" to find elements (locators) and "which" values to use (credentials).
- **How?** Used `cypress/fixtures/example.json` to store:
    - CSS Selectors (`user_name_field`, `password_field`, etc.)
    - Test Credentials (`userName`, `password`)

#### 3. Selector Specificity: `cy.get()` vs `cy.contains()`
- **`cy.get(selector)`**: Primarily used for finding elements by CSS selectors (IDs, classes, attributes). It is the standard way to target specific DOM nodes.
- **`cy.contains([selector], text)`**: 
    - Used for finding elements by their text content.
    - **Advanced Usage**: It can take an optional selector as the first argument to increase "specificity". This is critical in complex UIs where the same text appears in multiple places (e.g., finding a "Dashboard" link specifically within a side-menu rather than a top-bar).

#### 4. Asynchronous Command Handling
- **Concepts**: Managing the Cypress command queue using `.then()`.
- **Lessons Learned**: Fixed **Variable Shadowing** issues where local callback parameters were hiding outer-scope variables, ensuring data is properly assigned before being used in `it` blocks.

#### 5. Environment & Intellisense Configuration
- **Cypress Intellisense**: Implementation of `/// <reference types="cypress" />` at the top of spec files to enable full IDE autocomplete and type-checking.
- **File**: `specials.env.js` (Root) for handling environment-level configurations.
- **Config**: The use of `defineConfig` and `require` patterns in `cypress.config.js`.

#### 6. Project Foundation & Git
- Initialization with `git init`.
- Implementation of a `.gitignore` to prevent tracking of `node_modules` and sensitive env files.

---

### Getting Started

#### Run Cypress Test Runner (UI Mode)
```bash
npx cypress open
```

#### Run Cypress (Headless Mode)
```bash
npx cypress run
```

---

### 📁 Key Files Reference
- **Test Spec**: [authentication.cy.js](file:///c:/Users/Ayooluwa/Documents/tutorials_cy/cypress/e2e/authentication.cy.js)
- **Data Fixture**: [example.json](file:///c:/Users/Ayooluwa/Documents/tutorials_cy/cypress/fixtures/example.json)
- **Env Config**: [specials.env.js](file:///c:/Users/Ayooluwa/Documents/tutorials_cy/specials.env.js)
- **Cypress Config**: [cypress.config.js](file:///c:/Users/Ayooluwa/Documents/tutorials_cy/cypress.config.js)
