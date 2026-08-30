# language: pt
@web @login
Funcionalidade: Fluxo de Autenticação na Loja
  Como um usuário da plataforma
  Quero realizar login na aplicação
  Para acessar minha conta com segurança

  @login @positivo
  Cenário: Realizar login com credenciais válidas utilizando arquivo .env
    Dado que o usuário acessa a tela de login
    Quando informa as credenciais cadastradas nas variáveis de ambiente
    Então deve visualizar a confirmação de login com sucesso

  @login @negativo
  Cenário: Tentativa de login com credenciais inválidas
    Dado que o usuário acessa a tela de login
    Quando informa o e-mail "invalido@teste.com.br" e a senha "incorreta"
    Então deve visualizar a mensagem de erro "Your email or password is incorrect"