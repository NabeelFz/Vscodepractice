/// <reference types="cypress" />
 //Direct access to fixtures file and single data
 
describe("To test different concepts", ()=>{
    it("Test login", ()=>{
       
       // cy.visit("https://dev.ubbe.com/login")
       cy.visit("/")
        cy.get('.mb-4 > .text-white').contains("Welcome Back!")
        cy.origin("https://dev.ubbe.com",()=>{
            cy.fixture("Bank_login").then((data)=>{
                cy.get("input[name='username']").type(data.username)
                cy.get("input[name='password']").type(data.password)
                cy.wait(2000)
                cy.get('.btn-ubbe-gray').click()

        });
        
            // cy.origin('https://dev.ubbe.com/login', () => {
            //     cy.visit('app/dashboard');
            //     // Interact with elements or objects like gform on the other origin
            //     cy.window().then((win) => {
            //       expect(win.gform).to.exist; // Check if gform is defined
            //     });
            //   });
           // cy.window().then((win) => {
             //   cy.wrap(win).should('have.property', 'gform'); // Wait until gform is available
             // });
            //  cy.origin('https://dev.ubbe.com', () => {
            //       cy.visit("https://dev.ubbe.com/login")
                })

                
              })
            //   cy.visit('https://www.bbe.ca/')
              
            // cy.url().should('eq', 'https://dev.ubbe.com/app/dashboard')
            
        
        
    })
    


// Using hook and data driven testing
// describe("To test different concepts", ()=>{
//     it("Test login", ()=>{
//     cy.fixture("Bank_login").then((data)=>{
//         cy.visit("https://dev.ubbe.com/login")
//       //  data.forEach(userdata)=> {
//         cy.get("input[name='username']").type(userdatadata.username)
//         cy.get("input[name='password']").type(userdatadata.password)
//          cy.get('find-out-more-benefits').click();
//     })
// })   
//         })
    
    


