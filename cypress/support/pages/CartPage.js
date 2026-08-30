class CartPage {
  elements = {
    cartRows: () => cy.get('#cart_info_table tbody tr'),
    emptyCartSpan: () => cy.get('#empty_cart'),
    productDeleteButtons: () => cy.get('.cart_quantity_delete')
  };

  /**
   * Acessa a rota da página do carrinho
   */
  visitCart() {
    cy.visit('/view_cart');
  }

  /**
   * Limpa os cookies e local storage para garantir estado inicial limpo (carrinho vazio)
   */
  clearCartCookiesAndStorage() {
    cy.clearCookies();
    cy.clearLocalStorage();
  }

  /**
   * Remove um item específico pelo nome no carrinho
   * @param {string} productName 
   */
  removeProductByName(productName) {
    cy.contains('#cart_info_table tbody tr', productName)
      .find('.cart_quantity_delete')
      .click();
  }

  /**
   * Valida o número exato de itens presentes no carrinho
   * @param {number} expectedQuantity 
   */
  validateCartItemCount(expectedQuantity) {
    this.elements.cartRows().should('have.length', expectedQuantity);
  }

  /**
   * Recalcula a soma dos preços individuais (preço * quantidade) e valida o total
   */
  validateTotalCalculation() {
    this.elements.cartRows().each(($row) => {
      const priceText = $row.find('.cart_price p').text().replace('Rs. ', '').trim();
      const quantityText = $row.find('.cart_quantity button').text().trim();
      const totalText = $row.find('.cart_total p').text().replace('Rs. ', '').trim();

      const price = parseFloat(priceText);
      const quantity = parseInt(quantityText, 10);
      const expectedTotal = price * quantity;

      expect(parseFloat(totalText)).to.equal(expectedTotal);
    });
  }

  /**
   * Valida que o produto foi removido ou o carrinho está vazio
   */
  validateCartIsEmptyOrProductRemoved() {
    this.elements.cartRows().should('not.exist');
  }

  /**
   * Valida a mensagem de carrinho vazio
   * @param {string} expectedMessage 
   */
  validateEmptyCartMessage(expectedMessage) {
    this.elements.emptyCartSpan()
      .should('be.visible')
      .and('contain.text', expectedMessage);
  }
}

export default new CartPage();