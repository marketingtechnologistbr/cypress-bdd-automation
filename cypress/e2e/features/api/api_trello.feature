# language: pt
@api @trello
Funcionalidade: Validação de API e Contrato do Trello
  Como uma aplicação consumidora de serviços
  Quero enviar requisições GET para os endpoints do Trello
  Para garantir o status code, payload correto e validação do contrato

  @api_get @positivo
  Cenário: Consultar ações do Trello, validar status code e nome da lista
    Quando enviar um GET para o endpoint "https://api.trello.com/1/actions/592f11060f95a3d3d46a987a"
    Então o status code da resposta deve ser 200
    E o campo "name" dentro da estrutura "list" deve ser exibido nos logs

  @api_contrato @contrato
  Cenário: Validar o contrato JSON Schema do endpoint de ações
    Quando enviar um GET para o endpoint "https://api.trello.com/1/actions/592f11060f95a3d3d46a987a"
    Então a estrutura do JSON deve respeitar o contrato definido em "trello_action_schema.json"

  @api_get @negativo
  Cenário: Consultar uma ação inexistente do Trello e validar erro
    Quando enviar um GET para o endpoint "https://api.trello.com/1/actions/000000000000000000000000"
    Então o status code da resposta deve ser 404