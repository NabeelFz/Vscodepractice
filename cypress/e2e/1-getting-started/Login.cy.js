
describe("First test",() =>{
    it("To open the Website", ()=>{
        cy.visit("https://katalon-demo-cura.herokuapp.com/");
        cy.get('#menu-toggle > .fa').click()
        cy.get('.sidebar-nav > :nth-child(4) > a').click()
        cy.get('#txt-username').type("John Doe")
        cy.get('#txt-password').type("ThisIsNotAPassword")
        cy.get('#btn-login').click()
        
        cy.get("#combo_facility").select("Hongkong CURA Healthcare Center").find(":selected").contains("Hongkong CURA Healthcare Center");
       // cy.get('#combo_facility').should("contain.text", "Tokyo CURA Healthcare Center");
        cy.get("#chk_hospotal_readmission").click();
        cy.get('.checkbox-inline');
        cy.get('[type="radio"]').check("Medicaid");
        cy.get("#txt_visit_date").type("05/09/2024");
        cy.get("tr:nth-of-type(5) > td:nth-of-type(3)").click();
        cy.get('#txt_comment')
       // cy.wait(2000)
        cy.get("#txt_comment").click();
        
        cy.get("#txt_comment").type("this is comment section");
        cy.get('#btn-book-appointment').click()
        cy.get('.text-center > .btn').click();
        
                

        })
       
        });