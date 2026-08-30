# language: pt
@web @busca
Funcionalidade: Pesquisa de Produtos na Loja
  Como um usuário da plataforma
  Quero buscar por produtos no catálogo
  Para encontrar itens de meu interesse rapidamente

  @busca @positivo
  Cenário: Realizar busca de produto existente
    Dado que o usuário está na página de produtos
    Quando realiza a busca pelo produto "Dress"
    Então os resultados exibidos devem conter itens correspondentes

  @busca @negativo
  Cenário: Realizar busca por termo inexistente
    Dado que o usuário está na página de produtos
    Quando realiza a busca pelo produto "ProdutoInexistenteX1Y2Z3"
    Então não deve exibir nenhum produto na lista de resultados