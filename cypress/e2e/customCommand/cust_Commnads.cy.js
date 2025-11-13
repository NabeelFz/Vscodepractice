 describe('Customcommands', ()=>{

it("Access by css selector", ()=>{

cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    /*
    
cy.get('div#headerPanel>ul:nth-of-type(2)>li:nth-of-type(2)>a').click();
cy.contains('ParaSoft Demo Website');
*/
// Custom commands

cy.clicklink('Forgot login info?');
cy.get('.title').should('have.text','Customer Lookup' );

})
 });