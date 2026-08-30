# language: pt
@web @carrinho
Funcionalidade: Gerenciamento do Carrinho de Compras
  Como um usuário da plataforma
  Quero adicionar e remover produtos do carrinho
  Para garantir a precisão dos itens e valores antes de finalizar a compra

  @carrinho @positivo @calculo_preco
  Esquema do Cenário: Adicionar produtos ao carrinho e validar a soma dos preços
    Dado que o usuário está na página de produtos
    Quando adiciona <quantidade> produto(s) ao carrinho
    E navega até a tela de pagamento e carrinho
    Então a quantidade de itens deve ser igual a <quantidade>
    E a soma dos preços calculada deve corresponder aos itens adicionados

    Exemplos:
      | quantidade |
      | 1          |
      | 2          |
      | 3          |

  @carrinho @positivo
  Cenário: Remover produto do carrinho com sucesso
    Dado que o usuário possui o produto "Blue Top" no carrinho
    E navega até a tela de pagamento e carrinho
    Quando remove o produto "Blue Top" do carrinho
    Então o produto não deve mais ser exibido na lista do carrinho
    E deve visualizar a mensagem de carrinho vazio "Cart is empty"

  @carrinho @negativo
  Cenário: Tentar acessar o carrinho vazio
    Dado que o usuário não possui produtos no carrinho
    Quando navega até a tela de pagamento e carrinho
    Então deve visualizar a mensagem de carrinho vazio "Cart is empty"