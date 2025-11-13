/// <reference types="cypress" />
describe("To test different concepts", ()=>{
    it("Test assertion", ()=>{
        cy.visit("https://parabank.parasoft.com/parabank/index.htm")
        cy.get('#loginPanel > :nth-child(3) > a').click()
        cy.get('input[id="customer.firstName"]').type("Alex")
        cy.get('input[id="customer.lastName"]').type("meth")
        cy.get('input[id="customer.address.street"]').type("Address")
        cy.get('input[id="customer.address.city').type("MDK")
        cy.get('input[id="customer.address.state').type("Punjab")
        cy.get('input[id="customer.address.zipCode').type("0092")
        cy.get('input[id="customer.phoneNumber').type("0300")
        cy.get('input[id="customer.ssn').type("123456")
        cy.get('input[id="customer.username').type("demo")
        cy.get('input[id="customer.password').type("Password@1")
        cy.get('input[id="repeatedPassword"]').type("Password@1")
        cy.get('[colspan="2"] > .button').click()
        
    
    })

    });