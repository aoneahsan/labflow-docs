---
sidebar_position: 1
slug: /architecture/overview
title: Visão geral da arquitetura
description: "Como o LabFlow é feito: um aplicativo React sobre um projeto Postgres no Supabase com segurança por linha, Edge Functions, arquivos privados e Cloudflare Pages."
keywords:
  - arquitetura do LabFlow
  - Supabase Postgres
  - segurança por linha
  - Edge Functions
  - dados de saúde nos logs
  - LIMS em React e TypeScript
image: /img/labflow-social-card.png
---

# Visão geral da arquitetura

O LabFlow é um aplicativo web de página única sobre um banco de dados Postgres hospedado. Essa é a forma inteira.

## As partes {/* #the-pieces */}

| Camada | O quê |
|---|---|
| **Aplicativo** | React 19 + TypeScript, compilado com Vite. Rotas com TanStack Router, dados do servidor com TanStack Query, formulários com `react-hook-form` + Zod, componentes de base do React Aria Components, estilos em Tailwind CSS v4, gráficos em D3 |
| **Banco de dados** | **Supabase: um projeto Postgres hospedado**, que serve ao desenvolvimento e à produção |
| **Autorização** | **Segurança por linha, negando por padrão em todas as tabelas** |
| **Trabalho no servidor** | Edge Functions do Supabase, e funções SQL onde o trabalho é uma consulta |
| **Envio de arquivos** | FilesHub, sempre como objetos **privados**. Arquivos nunca entram no banco de dados |
| **Hospedagem estática** | **O Cloudflare Pages serve os arquivos compilados**, e nada mais roda ali |
| **Erros** | Sentry |
| **Análises** | Google Analytics 4, Amplitude e Microsoft Clarity |
| **Armazenamento local** | `strata-storage`, a única camada sobre o armazenamento do navegador |
| **Texto** | Toda palavra visível ao usuário passa pelo i18next |

## Um banco de dados, e desenvolvimento é produção {/* #one-database-and-dev-is-prod */}

Há **um projeto no Supabase**. Ele serve ao desenvolvimento e à produção, e isso é uma restrição de propósito, não um descuido: nada aqui pode ser testado em uma cópia que se comporte de outro jeito, e ninguém tem à mão um comando destrutivo de banco de dados.

### O esquema é TypeScript {/* #the-schema-is-typescript */}

Tabelas, colunas, índices, enums e políticas de segurança por linha são **declarados em TypeScript**, e as migrações são geradas a partir dessas declarações e aplicadas pela CLI do Supabase. Uma fonte da verdade, uma ferramenta que aplica, um histórico.

As migrações só avançam, só acrescentam e podem ser repetidas sem efeito. Qualquer coisa destrutiva é uma decisão à parte e explícita.

## Onde o trabalho do servidor acontece {/* #where-server-side-work-happens */}

Em dois lugares, e a divisão é proposital:

- **Funções SQL** onde o trabalho *é* uma consulta: os números do painel, a lista de membros, a situação calculada de um pedido. Todas rodam com os direitos de quem chama, filtradas pelo laboratório e com limite.
- **Edge Functions** onde o trabalho é uma sequência que não pode ficar pela metade: criar um laboratório, convidar ou retirar um membro, enviar um documento de identidade ou um certificado de acreditação, anexar um documento digitalizado, registrar um alerta de segurança.

As funções do servidor nunca entregam ao navegador um privilégio que ele não teria de outra forma. Onde uma roda com direitos elevados, o autor é fixado a partir da sessão verificada, e não lido do pedido.

## Os dados de pacientes não saem da fronteira {/* #patient-data-does-not-leave-the-boundary */}

**Nem em uma URL, nem em uma propriedade de análise, nem em uma linha de log, nem no conteúdo de um erro.**

| Canal | O que impede |
|---|---|
| **Logs** | Há um só registrador, e o uso direto de `console` em qualquer outro lugar é um erro de compilação. Ele **remove valores que parecem identificadores, seja qual for o nome da chave** (olhar só o nome da chave deixa passar `notes`, `comment`, `details`, `raw`) e, em produção, recusa objetos por que não pode responder |
| **Sentry** | A parte de consulta do endereço é removida do evento e também do rastro de navegação. Removê-la só do evento não basta: o rastro é gravado em cada navegação e em cada busca de dados |
| **Google Analytics** | Funciona só nas páginas públicas, a partir da primeira vez que o visitante rola a página, toca nela ou pressiona uma tecla, e recebe o endereço da página **sem os termos de busca** |
| **Amplitude** | Recebe **o padrão da rota**, nunca o endereço visitado |
| **URLs** | Nenhum nome, e-mail ou matrícula jamais aparece em uma. Uma pessoa é identificada por uma referência imprimível; uma amostra, pelo seu número |

A única exceção proposital é a busca de pacientes, que grava em `?q=` o texto digitado, para que uma busca possa ser compartilhada e reaberta. O histórico do navegador não é limpo, e esse é o custo que essa decisão deixa, dito e não escondido. O cabeçalho de referência leva o site e nada mais.

## Todo provedor é opcional {/* #every-provider-is-optional */}

Sentry, Amplitude, Clarity, Google Analytics e as notificações push dependem, cada um, **da sua própria chave**. Sem a chave, aquele provedor é ignorado por completo: o aplicativo roda sem nenhum deles, e nenhuma compilação precisa de um segredo para dar certo.

## Leia a seguir {/* #read-next */}

- [Isolamento entre laboratórios e segurança por linha](./tenancy-and-rls.md): como dois laboratórios dividem um banco de dados.
- [Registros e trilhas](./records-and-trails.md): um só autor por valor, histórico que só recebe acréscimos e resultados com versões.

Como um laboratório é impedido de ler as linhas de outro é o assunto de [isolamento entre laboratórios e segurança por linha](./tenancy-and-rls.md). De onde cada parte é servida está em [hospedagem e publicação](../deployment/overview.md), e o que mudou está no [histórico de mudanças](../changelog.md).
