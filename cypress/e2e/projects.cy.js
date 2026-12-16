describe('Portfolio Projects navigation', () => {
  it('opens Projects from the homepage and displays the seeded projects', () => {
    cy.intercept('GET', '/api/projects').as('getProjects')
    cy.visit('/')
    cy.contains('h1', "Hi, I'm Anton Nasr").should('be.visible')

    cy.get('nav[aria-label="Main navigation"]').contains('a', /^Projects$/).click()

    cy.location('pathname').should('eq', '/projects')
    cy.wait('@getProjects').its('response.statusCode').should('eq', 200)
    cy.contains('h1', /^Projects$/).should('be.visible')
    cy.contains('main article h2', /^Growing Planet$/).should('be.visible')
    cy.contains('main article h2', /^Database \/ SQL Coursework$/).should('be.visible')
    cy.contains('main article h2', /^React Portfolio$/).should('be.visible')
  })

  after(function () {
    if (this.test.parent.tests.every((test) => test.state === 'passed')) {
      cy.screenshot('projects-passed', { capture: 'runner' })
    }
  })
})
