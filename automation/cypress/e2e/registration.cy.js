describe("Intelligent Registration System", () => {

  
  beforeEach(() => {
    
    cy.visit("/frontend/index.html");

    cy.title().then(title => {
      cy.log("Page Title: " + title);
    });

    cy.url().then(url => {
      cy.log("Page URL: " + url);
    });
  });

  
  it("Negative Scenario - Missing Last Name", () => {

    cy.get("#firstName").type("Chaitanya");
  

    cy.get("#email").type("testuser@gmail.com");
    cy.get("#phone").type("+919876543210");

    cy.get('input[value="Male"]').check();

    cy.get("#password").type("Test@123");
    cy.get("#confirmPassword").type("Test@123");

    cy.get("#terms").check();

    
    cy.get("#lastName").focus().blur();

    
    cy.get("#lastName")
      .closest(".form-group")
      .should("have.class", "invalid")
      .find(".error-text")
      .should("contain.text", "This field is required")
      .and("be.visible");

   
    cy.get("#submitBtn").should("be.disabled");

    cy.screenshot("error-state");
  });


  it("Positive Scenario - Successful Registration", () => {

    cy.get("#firstName").type("Chaitanya");
    cy.get("#lastName").type("Darekar");

    cy.get("#email").type("validuser@gmail.com");
    cy.get("#phone").type("+919876543210");

    cy.get('input[value="Male"]').check();

    cy.get("#country").select("India");
    cy.get("#state").select("Maharashtra");
    cy.get("#city").select("Pune");

    cy.get("#password").type("Strong@123");
    cy.get("#confirmPassword").type("Strong@123");

    cy.get("#terms").check();

    cy.get("#submitBtn")
      .should("not.be.disabled")
      .click();

    cy.contains("Registration Successful")
      .should("be.visible");

    cy.screenshot("success-state");
  });

  
  it("Form Logic Validation", () => {

    
    cy.get("#country").select("USA");
    cy.get("#state").should("not.be.disabled").select("California");
    cy.get("#city").should("not.be.disabled").select("Los Angeles");

    
    cy.get("#password").type("123");
    cy.get(".password-strength span")
      .should("have.class", "strength-weak");

  
    cy.get("#confirmPassword")
      .type("wrong123")
      .blur();

    
    cy.get("#submitBtn").should("be.disabled");
  });

});
