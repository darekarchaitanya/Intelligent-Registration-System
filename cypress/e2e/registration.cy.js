it('Positive Scenario - Successful Registration', () => {
  cy.get('#firstName').clear().type('Rahul')
  cy.get('#lastName').clear().type('Sharma')
  cy.get('#email').type('rahul@test.com')

  cy.get('#country').select('USA')
  cy.get('#state').should('not.be.disabled').select('California')
  cy.get('#city').should('not.be.disabled').select('Los Angeles')

  cy.get('#password').type('Password@123')
  cy.get('#confirmPassword').type('Password@123').blur()

  // ✅ Terms & Conditions (if present)
  cy.get('body').then(($body) => {
    if ($body.find('#terms').length) {
      cy.get('#terms').check()
    }
  })

  // ✅ NOW button should enable
  cy.get('#submitBtn')
    .should('not.be.disabled')
    .click()

  cy.contains('Registration Successful').should('be.visible')
})
