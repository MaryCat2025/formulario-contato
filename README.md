# Formulário de Contato

Projeto de um formulário de contato desenvolvido com Node.js, permitindo que os usuários preencham seus dados e enviem mensagens por e-mail.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- Nodemailer
- Mailtrap
- Dotenv

## Estrutura do projeto

```text
formulario-contato/
├── public/
│   ├── contactform.html
│   ├── style.css
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Instalação

1. Clone o repositório:

```bash
git clone https://github.com/MaryCat2025/formulario-contato.git
```

2. Entre na pasta:

```bash
cd formulario-contato
```

3. Instale as dependências:

```bash
npm install
```

4. Configure o arquivo `.env` utilizando o `.env.example` como modelo.

## Configuração

O projeto utiliza variáveis de ambiente para armazenar as configurações de conexão com o Mailtrap.

É necessário preencher as informações SMTP da sua conta no arquivo `.env`.

## Como executar

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
```

Depois, acesse:

http://localhost:3000/

## Funcionalidades

- Formulário para preenchimento de nome, e-mail, assunto e mensagem.
- Validação dos campos.
- Verificação do formato do e-mail.
- Envio de mensagens utilizando Nodemailer.
- Integração com Mailtrap para testes de envio.

## Segurança

As credenciais SMTP ficam armazenadas no arquivo `.env`, que não deve ser publicado no GitHub.

O arquivo `.env.example` apresenta apenas os nomes das variáveis necessárias, sem credenciais reais.