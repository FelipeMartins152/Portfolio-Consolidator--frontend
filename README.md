# Consolidador de Carteira de Investimentos - Frontend

### Desenvolvedor:
- Projeto desenvolvido por mim, **Felipe Homem Martins** | [LinkedIn](https://www.linkedin.com/in/felipe-h-martins/) |

### Descrição do Projeto:
- Este projeto consiste em um sistema para centralizar os ativos dos usuários.
- O objetivo é facilitar a visualização dos ativos que o usuário possui em diferentes segmentos: ações, fundos imobiliários e criptomoedas.
- Será permitido cadastrar compras e vendas de ativos, visualizar a porcentagem da carteira em cada segmento, acompanhar o desempenho dos ativos e criar metas para sua carteira.

### Estrutura do Projeto
 
```
Portfolio-Consolidator--frontend/
├── docs/                      # Screenshots usadas neste README
├── public/                    # Arquivos estáticos (logo)
├── src/
│   ├── assets/                # Imagens importadas pelo código
│   ├── components/            # Componentes reutilizáveis (botões, inputs, sidebar, etc.)
│   │   ├── icons/             # Ícones em SVG
│   │   ├── login/             # Formulário de login
│   │   ├── signUp/            # Formulário de cadastro
│   │   ├── userProfile/       # Dados cadastrais, segurança e alteração de senha
│   │   └── welcome/           # Itens da tela de apresentação
│   ├── hooks/                 # Busca do perfil do usuário na API
│   ├── pages/                 # Telas da aplicação
│   ├── index.css              # Estilos globais e Tailwind
│   └── main.jsx               # Ponto de entrada e rotas
├── index.html                 # HTML base da aplicação
├── package.json               # Dependências e scripts
├── tailwind.config.js         # Configuração do Tailwind CSS
└── vite.config.js             # Configuração do Vite
```

### Como rodar
 
**Pré-requisitos:**
- [Node.js](https://nodejs.org/) 18.18 ou superior (versão LTS recomendada)
- [Backend do projeto](https://github.com/FelipeMartins152/Portfolio-Consolidator--backend) rodando em `http://localhost:8080`, necessário para cadastro, login e perfil
 
**Passo a passo:**
 
1. Clone o repositório e entre na pasta:
 
    ```bash
    git clone https://github.com/FelipeMartins152/Portfolio-Consolidator--frontend.git
    cd Portfolio-Consolidator--frontend
    ```
 
2. Instale as dependências:
 
    ```bash
    npm install
    ```
 
3. Inicie o servidor de desenvolvimento:
 
    ```bash
    npm run dev
    ```
 
4. Acesse `http://localhost:5173` no navegador.
 
> O backend só aceita requisições vindas de `http://localhost:5173`. Se essa porta estiver ocupada, o Vite inicia em outra e as chamadas à API são bloqueadas pelo CORS.

##

### Screenshots

- Tela de Aprensentação

![Tela de Apresentação](./docs/WelcomePage.png)

- Tela de Cadastro

![Tela de Cadastro](./docs/SignUpPage.png)

- Tela de Login

![Tela de Login](./docs/LoginPage.png)