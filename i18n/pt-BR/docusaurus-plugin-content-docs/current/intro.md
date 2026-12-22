---
sidebar_position: 1
slug: /intro
title: Introdução ao LabFlow
description: "O LabFlow é um software para laboratórios clínicos, com um diretório público e portais para pacientes e profissionais de saúde. Aqui está o que ele é e o que não é."
keywords:
  - LabFlow
  - LIMS
  - sistema de gestão laboratorial
  - LIMS para vários laboratórios
  - software de laboratório clínico
  - LIMS com Supabase e Postgres
  - segurança por linha
  - cadeia de custódia da amostra
image: /img/labflow-social-card.png
---

# Introdução ao LabFlow

**O LabFlow é um sistema de gestão laboratorial (LIMS) para laboratórios clínicos, feito para vários laboratórios, com um diretório público onde pacientes encontram laboratórios e laboratórios pedem para entrar.** As duas metades são o produto. Onde elas se encontram, o sistema do laboratório é a referência, e o diretório lê dele.

Ele está no ar em **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)** e é feito pela equipe do LabFlow.

:::info[Esta documentação descreve o que está pronto]
Cada página aqui descreve o que o aplicativo faz hoje. O que **não** foi feito, e o que foi feito mas ainda não foi publicado, está em [Situação e limites](./roadmap.md).
:::

## As duas metades {/* #the-two-halves */}

**O lado público** é aberto a qualquer pessoa: as páginas de apresentação e as jurídicas, um blog, páginas de comparação, um `/sitemap` e um `/feed` gerados a partir do registro de rotas, e um diretório de laboratórios em que cada listagem mostra o que aquele laboratório declarou sobre si e que uma pessoa da equipe do LabFlow revisou.

**O sistema do laboratório** é onde trabalha um laboratório que entrou na sua conta: pacientes, um catálogo de exames codificado, painéis e intervalos de referência, pedidos, amostras e a sua cadeia de custódia, registro de amostras, etiquetas, registro de resultados, revisão e liberação, e um painel operacional. Em volta dessa espinha ficam o faturamento, o estoque e os equipamentos, o controle de qualidade, a conformidade e a auditoria, os documentos e o fluxo de trabalho, os agendamentos e a coleta domiciliar, os relatórios e as análises, e os registros de pesquisa, população e telemedicina.

## Quem usa {/* #who-uses-it */}

| Quem | Onde |
|---|---|
| **Equipe do laboratório**: proprietário, gerente, patologista, técnico sênior, técnico, responsável pela qualidade, flebotomista, recepcionista, assistente de faturamento | O sistema do laboratório, com um menu lateral feito para cada função |
| **Pacientes** | O [portal do paciente](./user-guide/patient-portal.md) |
| **Profissionais de saúde** | O [portal do profissional de saúde](./user-guide/clinician-portal.md) |
| **A equipe do LabFlow** | A [administração da plataforma](./user-guide/platform-administration.md) |

## Onde usar {/* #where-to-use-it */}

O LabFlow é um aplicativo web em [labflow.aoneahsan.com](https://labflow.aoneahsan.com), que se adapta do celular ao computador. Um [aplicativo Android](./getting-started/android-app.md), que é o mesmo aplicativo, está no [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). **Não há aplicativo para iOS**, nem extensão de navegador, nem complemento para prontuário eletrônico.

**Outros sistemas podem ler o LabFlow, e apenas ler.** Há uma API com chaves de acesso e um documento OpenAPI, uma conexão MCP para assistentes, webhooks e agendas por link. Nenhuma conexão da equipe consegue ver quem é um paciente. O [guia do desenvolvedor](./developers/index.md) lista o que cada uma alcança.

**Não há interface ao vivo com analisador, prontuário eletrônico ou sistema hospitalar.** HL7 v2 e FHIR R4 são [exportados e importados como arquivos](./user-guide/interoperability.md).

## A tecnologia, em um parágrafo {/* #the-stack-in-one-paragraph */}

O LabFlow é um aplicativo de página única em React 19 + TypeScript, feito com Vite, com rotas do TanStack Router, dados do servidor no TanStack Query, formulários em `react-hook-form` + Zod, componentes acessíveis do React Aria Components, estilo em Tailwind CSS v4, gráficos em D3, e todo texto visível passando pelo i18next. O backend é o **Supabase: um único projeto Postgres hospedado, que serve tanto ao desenvolvimento quanto à produção**, com **segurança por linha que nega por padrão em todas as tabelas**. O trabalho de servidor que exige mais do que uma consulta roda em Edge Functions do Supabase. Os arquivos enviados vão para o FilesHub como objetos privados, nunca para o banco de dados. Os erros vão para o Sentry, sem os parâmetros do endereço. **O Cloudflare Pages serve os arquivos estáticos gerados.** Nenhum dado de paciente fica guardado ali.

Veja em [Arquitetura](./architecture/overview.md) como essas peças se encaixam.

## Como entrar {/* #signing-in */}

**A autenticação é o login com Google pelo Supabase, e o LabFlow não guarda nenhuma senha própria.** O seu laboratório associa uma conta do Google ao seu registro de usuário, e essa conta é a sua chave. Isso também significa que o laboratório pode retirá-la sem esperar por ninguém daqui. Qualquer verificação em duas etapas que a sua organização já exija da conta do Google vale antes de se chegar ao LabFlow.

Depois da conta vem o laboratório: uma conta pode ter vínculos com vários, e o que você escolher decide a sua função e tudo o que você pode ver. [Primeiros passos](./getting-started/quick-start.md) mostra o caminho.

## Sobre conformidade, com honestidade {/* #on-compliance-said-honestly */}

**O LabFlow é atento à HIPAA. Ele não está em conformidade com a HIPAA, e nenhum software pode estar**: a conformidade é uma propriedade de uma organização e dos seus processos, não de um produto. O que o LabFlow oferece é o lado técnico: isolamento entre laboratórios imposto no banco de dados, acesso com o mínimo de privilégios, trilhas de auditoria que só recebem acréscimos e nunca são editadas, e registros de erros e de uso que nunca carregam dados de pacientes. O trabalho regulatório (a sua avaliação de riscos, os seus contratos, o treinamento da sua equipe) continua sendo seu.

O LabFlow não tem autorização da FDA, nem acreditação CAP ou CLIA, nem atestado SOC 2.

## Para quem é {/* #who-it-is-for */}

Para laboratórios clínicos independentes e laboratórios de referência que querem pacientes, pedidos, amostras e resultados em um só sistema, com uma cadeia de custódia de verdade e uma trava de liberação de verdade. Se você precisa de uma interface ao vivo com analisadores ou prontuários, leia primeiro [Situação e limites](./roadmap.md): o LabFlow não tem.

## Como esta documentação está organizada {/* #how-this-documentation-is-organised */}

- **[Primeiros passos](./getting-started/quick-start.md)**: criar uma conta, criar um laboratório ou entrar em um, e se orientar.
- **[Guia do usuário](./user-guide/overview.md)**: uma página para cada área pronta do produto, incluindo os portais do paciente e do profissional de saúde e a administração da plataforma.
- **[Arquitetura](./architecture/overview.md)**: o banco de dados, o isolamento e a segurança por linha, e as regras de integridade dos registros.
- **[Situação e limites](./roadmap.md)**: o que não foi feito, e o que foi feito mas ainda não foi publicado.
- **[Sobre o LabFlow](./author.md)**: como falar com a equipe do LabFlow.

**A seguir:** [Primeiros passos →](./getting-started/quick-start.md)
