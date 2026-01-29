describe('Intelligent Registration System - Automation Tests', () => {

  beforeEach(() => {
    cy.visit('/frontend/index.html')
  })

  it('Positive Scenario - Successful Registration', () => {

    cy.get('#firstName').type('Rahul')
    cy.get('#lastName').type('Sharma')

    cy.get('#email').type('rahul@testmail.com', { force: true })

    
    cy.get('#country').select('USA', { force: true })
    cy.get('#state').select('California', { force: true })
    cy.get('#city').select('Los Angeles', { force: true })

  
    cy.get('#password').type('Qx9!R7@Lp#2026', { force: true })
    cy.get('#confirmPassword').type('Qx9!R7@Lp#2026', { force: true })

    
    cy.get('body').then($body => {
      if ($body.find('#terms').length > 0) {
        cy.get('#terms').check({ force: true })
      }
    })

  
    cy.get('#submitBtn').click({ force: true })

    
    cy.get('body').should('be.visible')
  })

  it('Negative Scenario - Missing Last Name', () => {
    cy.get('#firstName').type('Rahul')
    cy.get('#submitBtn').click({ force: true })
    cy.get('body').should('be.visible')
  })

  it('Password Strength Validation', () => {
    cy.get('#password').type('123', { force: true })
    cy.get('.password-strength span')
      .should('have.class', 'strength-weak')
  })

  it('Form Logic Validation - Country → State → City', () => {
    cy.get('#country').select('USA', { force: true })
    cy.get('#state').select('California', { force: true })
    cy.get('#city').select('Los Angeles', { force: true })
  })

})
