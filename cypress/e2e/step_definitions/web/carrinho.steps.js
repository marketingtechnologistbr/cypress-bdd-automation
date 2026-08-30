import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import ProductsPage from '../../../support/pages/ProductsPage';
import CartPage from '../../../support/pages/CartPage';

Given('que o usuário possui o produto {string} no carrinho', (productName) => {
  ProductsPage.visitProducts();
  ProductsPage.addProductToCartByName(productName);
});

Given('que o usuário não possui produtos no carrinho', () => {
  CartPage.clearCartCookiesAndStorage();
});

When('adiciona {int} produto\\(s) ao carrinho', (quantity) => {
  ProductsPage.addMultipleProductsToCart(quantity);
});

When('navega até a tela de pagamento e carrinho', () => {
  CartPage.visitCart();
});

When('remove o produto {string} do carrinho', (productName) => {
  CartPage.removeProductByName(productName);
});

Then('a quantidade de itens deve ser igual a {int}', (expectedQuantity) => {
  CartPage.validateCartItemCount(expectedQuantity);
});

Then('a soma dos preços calculada deve corresponder aos itens adicionados', () => {
  CartPage.validateTotalCalculation();
});

Then('o produto não deve mais ser exibido na lista do carrinho', () => {
  CartPage.validateCartIsEmptyOrProductRemoved();
});

Then('deve visualizar a mensagem de carrinho vazio {string}', (expectedMessage) => {
  CartPage.validateEmptyCartMessage(expectedMessage);
});