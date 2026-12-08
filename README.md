# Conta Clara Chat BR — Agente Financeiro MCP

Crie uma aplicação web responsiva chamada Agente Financeiro MCP, totalmente em português do Brasil.

O objetivo é simular um assistente financeiro bancário que conversa com o cliente e responde perguntas sobre contas, saldos e transações.

Nesta primeira versão, utilize dados locais fictícios, sem integração real com bancos ou necessidade de chaves de API.

**Aviso: Ambiente demonstrativo — todos os dados apresentados são fictícios.**

## Sobre o projeto

O Conta Clara Chat BR foi desenvolvido como parte do desafio da DIO **“Levando o Banco para Onde o Cliente Já Está: Um Agente Financeiro com MCP”**.

A proposta é oferecer uma experiência de atendimento financeiro por meio de uma conversa em português, permitindo que o usuário consulte informações bancárias de maneira simples e objetiva.

## Funcionalidades

A aplicação possui:

- Interface moderna de chat, com aparência de aplicativo bancário.
- Dados fictícios de duas contas bancárias.
- Consulta de saldo total e individual das contas.
- Consulta das últimas transações.
- Identificação de gastos por categoria.
- Consulta de maiores despesas.
- Respostas em linguagem natural.
- Apresentação organizada das informações em tabelas.
- Design responsivo para computador e celular.

## Origem dos dados

Nesta versão, são utilizados dados locais fictícios (mock data), sem conexão real com instituições financeiras.

A integração com Pluggy MCP e Plaid MCP não foi implementada. A aplicação demonstra a experiência de conversa e está preparada conceitualmente para uma futura evolução com essas integrações.

## Integração MCP — configuração planejada

Para uma futura implementação, foram considerados os seguintes serviços:

### Pluggy MCP

- Servidor: https://mcp.pluggy.ai/mcp
- Transporte: Streamable HTTP.
- Configurar o endereço do servidor em um cliente compatível com MCP.
- Validar a conexão e consultar as ferramentas disponibilizadas.

### Plaid MCP — Sandbox

- Criar uma conta de desenvolvedor na Plaid.
- Obter Client ID e Secret no ambiente Sandbox.
- Instalar o `uv`.
- Configurar o servidor `mcp-server-plaid` utilizando `uvx` e credenciais em variáveis de ambiente.
- Criar um Item de teste e consultar contas, saldos e transações.

**Importante:** essas integrações são etapas planejadas e não estão ativas nesta versão. Nenhuma credencial, token ou senha deve ser publicada no repositório.

## Desenvolvimento com Lovable

A aplicação foi criada com auxílio da plataforma Lovable, utilizando uma especificação em português para desenvolver um chat financeiro com dados locais fictícios.

Durante os testes, foram solicitados ajustes para melhorar a interpretação das perguntas e permitir respostas com múltiplas informações, incluindo consultas de saldo, transações recentes e despesas por categoria.

## Melhoria selecionada

Foi aprimorada a capacidade do assistente de interpretar perguntas em linguagem natural e responder a solicitações com mais de uma informação, apresentando os resultados de maneira organizada e objetiva.

## Tecnologias e ferramentas

- Lovable — criação da aplicação.
- GitHub — versionamento e armazenamento do código.
- MCP — tecnologia prevista para futuras integrações.
- Dados locais fictícios — simulação das informações bancárias.

## Aplicação publicada

Acesse a aplicação:

https://conta-clara-chat-br.lovable.app

## Repositório GitHub

https://github.com/TonyArantes/conta-clara-chat-br

## Desenvolvimento local

Para executar o projeto localmente, é necessário ter Node.js e npm instalados.

```bash
git clone https://github.com/TonyArantes/conta-clara-chat-br.git
cd conta-clara-chat-br
npm install
npm run dev
```

## Construído com Lovable

Este projeto foi desenvolvido com [Lovable](https://lovable.dev/).

[Continuar desenvolvendo no Lovable](https://lovable.dev/projects/41fd0c17-ce56-4846-aee3-132aaa89b909).
