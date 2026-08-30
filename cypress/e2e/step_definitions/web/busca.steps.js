import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import ProductsPage from '../../../support/pages/ProductsPage';

Given('que o usuário está na página de produtos', () => {
  ProductsPage.visitProducts();
});

When('realiza a busca pelo produto {string}', (productName) => {
  ProductsPage.searchProduct(productName);
});

Then('os resultados exibidos devem conter itens correspondentes', () => {
  ProductsPage.validateSearchResultsExist();
});

Then('não deve exibir nenhum produto na lista de resultados', () => {
  ProductsPage.validateNoSearchResults();
});