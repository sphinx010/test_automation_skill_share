import hidden_variables from "../../specials.env";
import user_data from "../fixtures/example.json"

describe("Authentication for Orange HRM", () => {

  let user_data, username, password, password_field, user_name_field, login_button, dashboard_header;
  beforeEach(() => {
    cy.visit("/")
    cy.fixture('example.json').then((data) => {
      user_data = data
      username = user_data.userName
      password = user_data.password
      password_field = user_data.password_field
      user_name_field = user_data.user_name_field
      login_button = user_data.login_button
      dashboard_header = user_data.dashboard_header
    })

  })

  it("tests for valid login page navigation", () => {
    cy.contains('body', 'OrangeHRM OS 5.8')
      .should('be.visible')
    cy.url()
      .should('include', 'auth/login')
  })

  it.only('that the login function is working', () => {
    cy.get(user_name_field).type(hidden_variables.user_name)
    cy.get(password_field).type(hidden_variables.password)
    cy.get(login_button).click()
    cy.get(dashboard_header)
      .should('be.visible')
    cy.contains('.oxd-topbar-header-title', 'Dashboard')
      .should('be.visible')
    cy.contains(':nth-child(8) > .oxd-main-menu-item > .oxd-text', 'Dashboard')
      .should('be.visible')
  })
})