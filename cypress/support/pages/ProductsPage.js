class ProductsPage {
  elements = {
    searchInput: () => cy.get('#search_product'),
    searchButton: () => cy.get('#submit_search'),
    searchResultsTitle: () => cy.get('.features_items .title'),
    productCards: () => cy.get('.features_items .col-sm-4'),
    firstAddToCartButton: () => cy.get('.features_items .col-sm-4 .add-to-cart').first(),
    continueShoppingButton: () => cy.get('.modal-content button.close-modal')
  };

  /**
   * Acessa a página de produtos
   */
  visitProducts() {
    cy.visit('/products');
  }

  /**
   * Realiza a busca por um termo no campo de pesquisa
   * @param {string} productName 
   */
  searchProduct(productName) {
    this.elements.searchInput().clear().type(productName);
    this.elements.searchButton().click();
  }

  /**
   * Adiciona um produto específico ao carrinho buscando pelo texto
   * @param {string} productName 
   */
  addProductToCartByName(productName) {
    cy.contains('.productinfo', productName)
      .find('.add-to-cart')
      .click();
    this.elements.continueShoppingButton().click();
  }

  /**
   * Adiciona N produtos sequenciais ao carrinho
   * @param {number} quantity 
   */
  addMultipleProductsToCart(quantity) {
    for (let i = 0; i < quantity; i++) {
      this.elements.productCards().eq(i).find('.add-to-cart').first().click();
      this.elements.continueShoppingButton().click();
    }
  }

  /**
   * Valida a presença de resultados da busca
   */
  validateSearchResultsExist() {
    this.elements.productCards().should('have.length.greaterThan', 0);
  }

  /**
   * Valida que nenhum resultado foi retornado na busca
   */
  validateNoSearchResults() {
    this.elements.productCards().should('have.length', 0);
  }
}

export default new ProductsPage();