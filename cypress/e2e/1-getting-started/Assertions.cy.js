/// <reference types="cypress" />
describe("To test different concepts", ()=>{
    it("Test assertion", ()=>{
        cy.visit("https://parabank.parasoft.com/parabank/index.htm")
        cy.get("input[name='username']").type("User")
        cy.get("input[name='password']").type("Pass")
        cy.get(':nth-child(5) > .button').click();
        //cy.get('.title').contains("Error!")
       //  cy.get('.error').contains("The username and password could not be verified.")
         cy.get('.error').should("have.text","The username and password could not be verified.")
    })
})