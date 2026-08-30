# Projeto de Automação de Testes - Cypress, Cucumber (BDD) & Allure Report

Projeto completo de testes automatizados E2E (Web) e API utilizando **Cypress**, **Cucumber (Gherkin/BDD)**, **JavaScript**, padrão **Page Object (POM)** e relatórios com **Allure**.

---

## 🛠️ Pré-requisitos

Antes de iniciar, certifique-se de ter instalado em sua máquina:
* [Node.js](https://nodejs.org/) (Versão 18 ou superior)
* [Git](https://git-scm.com/)
* [Allure Commandline](https://github.com/allure-framework/allure2) (Para visualização local do relatório)

---

## 🚀 Instalação do Ambiente

1. **Clonar o repositório ou descompactar o projeto:**
   ```bash
   cd cypress-bdd-automation
   ```

2. **Instalar as dependências do projeto:**
   ```bash
   npm install
   ```

3. **Configurar as Variáveis de Ambiente:**
   Crie um arquivo `.env` na raiz do projeto com base no arquivo `.env.example`:
   ```bash
   cp .env.example .env
   ```
   *Edite o arquivo `.env` preenchendo as variáveis `USER_EMAIL` e `USER_PASSWORD` se desejar utilizar credenciais personalizadas.*

---

## 🧪 Execução dos Testes

### 1. Interface Gráfica do Cypress (Modo Interativo)
```bash
npm run cypress:open
```

### 2. Execução Headless via Terminal (Todos os testes)
```bash
npm run cypress:run
```

### 3. Execução com Geração de Relatório Allure Report
```bash
npm run test
```

---

## 📊 Gerando e Visualizando o Allure Report

Após rodar a suíte através do comando `npm run test`, os resultados brutos serão salvos em `allure-results/`.

Para abrir a interface web do relatório Allure:
```bash
npm run allure:open
```

---

## 📁 Estrutura de Tags Cucumber

Os cenários estão organizados com anotações/tags:
* `@web`: Testes de Interface
* `@api`: Testes de Serviço/Contrato
* `@login`: Cenários relativos ao fluxo de login
* `@positivo` / `@negativo`: Classificação por tipo de teste
* `@contrato`: Validação de JSON Schema
