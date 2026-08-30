import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../../support/pages/LoginPage';

Given('que o usuário acessa a tela de login', () => {
  LoginPage.visitLogin();
});

When('informa as credenciais cadastradas nas variáveis de ambiente', () => {
  const email = Cypress.env('USER_EMAIL');
  const password = Cypress.env('USER_PASSWORD');
  
  LoginPage.fillLoginForm(email, password);
});

When('informa o e-mail {string} e a senha {string}', (email, password) => {
  LoginPage.fillLoginForm(email, password);
});

Then('deve visualizar a confirmação de login com sucesso', () => {
  LoginPage.validateSuccessfulLogin();
});

Then('deve visualizar a mensagem de erro {string}', (expectedMessage) => {
  LoginPage.validateErrorMessage(expectedMessage);
});