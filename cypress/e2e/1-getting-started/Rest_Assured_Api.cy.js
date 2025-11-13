describe('API Testing with Cypress', () => {
  it('GET - Validate Status Code', () => {
    cy.request('https://beeceptor.com')
      .then((response) => {
        expect(response.status).to.eq(200)
       // expect(response.body).to.have.property('userId', 1)
       // expect(response.body).to.have.property('id', 1)
       // expect(response.body).to.have.property('title')
      })
  })
})