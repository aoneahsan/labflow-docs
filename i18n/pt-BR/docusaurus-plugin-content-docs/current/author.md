---
sidebar_position: 99
slug: /author
sidebar_label: "Sobre o LabFlow"
title: "Sobre o LabFlow e como falar com a equipe"
description: "Quem faz o LabFlow e como falar com a equipe: contato, correções destes documentos, apoio ao projeto, como citar o LabFlow e o código aberto em que se apoia."
keywords:
  - LabFlow
  - equipe do LabFlow
  - contato do LabFlow
  - citar o LabFlow
  - LIMS
image: /img/labflow-social-card.png
---

# Sobre o LabFlow

O LabFlow é um sistema de gestão de laboratório para vários laboratórios clínicos, projetado, construído e mantido pela **equipe do LabFlow**.

## Fale com a equipe do LabFlow {/* #contact-the-labflow-team */}

| Canal | |
|---|---|
| **E-mail** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **Correções da documentação** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs): problemas e sugestões de edição |
| **Apoiar o projeto** | [Apoiar o LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

Se você quer o LabFlow no seu laboratório, o e-mail é o canal mais rápido.

## Com que o LabFlow é feito {/* #what-labflow-is-built-with */}

React 19 e TypeScript na frente, um projeto Postgres hospedado no Supabase por trás, e a segurança por linha como a fronteira de acesso de verdade, não uma camada de verificações do aplicativo sobre um banco de dados aberto. O esquema é declarado em TypeScript, e as migrações são geradas a partir dele.

Os princípios que lhe dão forma estão nas [páginas de arquitetura](./architecture/overview.md): um só autor por valor, trilhas que só recebem acréscimos, resultados com versões e nenhum número na tela que o banco de dados não tenha calculado.

## Licença {/* #licensing */}

O **repositório do aplicativo LabFlow é privado**. Este **repositório da documentação é público**, para que os documentos possam ser indexados, lidos e corrigidos sem expor o código do aplicativo.

## Apoiar o projeto {/* #supporting-the-project */}

1. **Contribua financeiramente**: [Apoiar o LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow).
2. **Envie correções.** Se uma página daqui descreve algo que não corresponde ao produto, isso é um defeito da documentação e merece um e-mail ou um aviso no repositório. A exatidão é a razão de ser deste site.

## Como citar o LabFlow {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## Agradecimentos {/* #acknowledgements */}

- **React**, **TanStack** (Query, Router) e **React Aria Components**: a base de execução, a camada de rotas e dados e os componentes acessíveis.
- **Supabase** e **PostgreSQL**: o banco de dados, e a segurança por linha que faz do isolamento entre laboratórios algo que se prova, e não que se promete.
- **D3**: todos os gráficos do produto.
- **LOINC**: sem um catálogo codificado, o nome de um exame é só uma palavra.
- **Docusaurus**: o que você está lendo.

Todas as páginas daqui estão no [mapa do site](/sitemap), todos os artigos estão no [blog](/blog), e [o feed](/feed) traz os mais recentes. Um laboratório que quer a sua própria cópia, com a sua marca, deve ler [o que uma licença white label entrega](./white-label/what-is-delivered.md) e [como ela é configurada](./white-label/setup.md).
