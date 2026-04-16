import hidden_variables from "../../specials.env";
import user_data from "../fixtures/example.json"

describe("Authentication for Orange HRM", () => {

  let auth_values;
  beforeEach(() => {
    cy.visit("/")
    cy.fixture('example.json').then((data) => {
      auth_values = data;
    })

  })

  it("tests for valid login page navigation", () => {
    cy.url()
      .should('include', auth_values.login_endpoint)
  })

  it('that the login function is working', () => {
    cy.get(auth_values.user_name_field).type(hidden_variables.user_name)
    cy.get(auth_values.password_field).type(hidden_variables.password)
    cy.get(auth_values.login_button).click()
    cy.get(auth_values.dashboard_header).should('be.visible')
  })

  it.only('tests that user cannot login with invalid credentials', () => {
    cy.intercept('POST', `**${auth_values.login_endpoint}`).as('login')
    cy.get(auth_values.user_name_field).type(auth_values.invalid_username)
    cy.get(auth_values.password_field).type(auth_values.invalid_password)
    cy.get(auth_values.login_button).click()
    cy.wait('@login').then((interception) => {
      expect(interception.response.statusCode).to.eq(401)
    })
    cy.contains(auth_values.invalid_error_message).should('be.visible')
  })

  it('tests that the forget password function is working', () => {
    cy.intercept('POST', `**/${auth_values.forget_password_endpoint}`).as('forget_password')
    cy.get(auth_values.forgot_password_link).click()
    cy.contains(auth_values.forget_password_text_component, "Reset Password").should('be.visible')
    cy.get(auth_values.forget_password_userName_field).type(hidden_variables.user_name)
    cy.get(auth_values.forget_password_submit_button).click({ force: true, timeout: 1000 })
    cy.wait('@forget_password').then((interception) => {
      expect(interception.response.statusCode).to.eq(200)
    })
    cy.url().should('include', auth_values.forget_password_endpoint)
    cy.contains(auth_values.forget_password_success_message).should('be.visible')
  })


})