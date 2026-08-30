import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import Ajv from 'ajv';
import TrelloService from '../../../support/services/TrelloService';

let apiResponse;

When('enviar um GET para o endpoint {string}', (url) => {
  cy.log(`[SERVICE] Enviando requisição GET para: ${url}`);
  
  TrelloService.getAction(url).then((response) => {
    apiResponse = response;
  });
});

Then('o status code da resposta deve ser {int}', (statusCode) => {
  cy.log(`Validando Status Code: ${statusCode}`);
  expect(apiResponse.status).to.eq(statusCode);
});

Then('o campo {string} dentro da estrutura {string} deve ser exibido nos logs', (field, structure) => {
  const listObject = apiResponse.body.data[structure];
  const listName = listObject[field];
  
  cy.log(`[LOG SUCESSO] Conteúdo do campo "${field}" da estrutura "${structure}": ${listName}`);
  console.log(`[API TRELLO LOG] ${structure}.${field} = "${listName}"`);
  
  expect(listName).to.exist;
});

Then('a estrutura do JSON deve respeitar o contrato definido em {string}', (schemaFileName) => {
  cy.fixture(`schemas/${schemaFileName}`).then((schema) => {
    const ajv = new Ajv({ allErrors: true, strict: false });
    const validate = ajv.compile(schema);
    const valid = validate(apiResponse.body);

    if (!valid) {
      cy.log('Erros encontrados no Contrato:', JSON.stringify(validate.errors));
    }

    expect(valid, `O contrato JSON Schema (${schemaFileName}) é válido`).to.be.true;
  });
});