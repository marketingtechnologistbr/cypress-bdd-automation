class TrelloService {
  /**
   * Realiza uma requisição GET para o endpoint informado
   * @param {string} url - URL completa ou endpoint da API
   * @returns {Cypress.Chainable} - Retorna o objeto cy.request
   */
  getAction(url) {
    return cy.request({
      method: 'GET',
      url: url,
      failOnStatusCode: false
    });
  }
}

export default new TrelloService();