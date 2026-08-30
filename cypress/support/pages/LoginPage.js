class LoginPage {
  elements = {
    loginInputEmail: () => cy.get('[data-qa="login-email"]'),
    loginInputPassword: () => cy.get('[data-qa="login-password"]'),
    loginButton: () => cy.get('[data-qa="login-button"]'),
    loggedInUserHeader: () => cy.contains('Logged in as'),
    errorMessage: () => cy.get('.login-form p')
  };

  /**
   * Navega para a rota de login
   */
  visitLogin() {
    cy.visit('/login');
  }

  /**
   * Preenche os campos de credenciais e envia o formulário
   * @param {string} email 
   * @param {string} password 
   */
  fillLoginForm(email, password) {
    this.elements.loginInputEmail().type(email);
    this.elements.loginInputPassword().type(password);
    this.elements.loginButton().click();
  }

  /**
   * Valida a exibição do nome do usuário logado no cabeçalho
   */
  validateSuccessfulLogin() {
    this.elements.loggedInUserHeader().should('be.visible');
  }

  /**
   * Valida o texto da mensagem de erro exibida no login
   * @param {string} expectedMessage 
   */
  validateErrorMessage(expectedMessage) {
    this.elements.errorMessage()
      .should('be.visible')
      .and('contain.text', expectedMessage);
  }
}

export default new LoginPage();