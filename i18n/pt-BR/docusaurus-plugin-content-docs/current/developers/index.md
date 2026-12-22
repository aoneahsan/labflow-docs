---
sidebar_position: 1
slug: /developers/
title: "LabFlow para desenvolvedores"
description: "Leia dados do LabFlow em um script, um assistente de IA, outro sistema ou um calendário. Pacientes leem os próprios laudos; a equipe, dados que não identificam."
keywords:
  - api do labflow
  - api de laboratório
image: /img/labflow-social-card.png
---

# LabFlow para desenvolvedores

**O LabFlow pode ser lido de fora, e só lido.** Um paciente pode deixar um assistente resumir os seus laudos; um gerente de laboratório pode levar o tempo de entrega e o controle de qualidade para uma planilha, ou saber no momento em que um analisador sai de uso. Nada de fora do LabFlow jamais grava, e nenhuma conexão da equipe vê quem é um paciente.

## Quem alcança o quê? {/* #who-reaches-what */}

| Você é | Aplicativos de fora podem ler | Nunca |
|---|---|---|
| Um **paciente** (conta do portal) | Os seus laudos liberados e os resultados deles, os seus pedidos e visitas, as suas faturas | Os registros de outra pessoa |
| Da **equipe** (um membro do laboratório) | Contagens de carga de trabalho e tempo de entrega, materiais e corridas de controle, equipamentos e as datas previstas, estoque e lotes, o catálogo de exames, cada um só se a sua função abre aquela área no LabFlow | O nome, a data de nascimento, o contato ou o prontuário de um paciente, a ligação entre uma amostra e um paciente, ou um resultado |

Pacientes conectam em **Acesso e aplicativos**, no portal; a equipe, em **Configurações → Aplicativos e assistentes**.

## De qual entrada você precisa? {/* #which-door-do-you-need */}

| Você quer | Use |
|---|---|
| Que um script ou outro sistema leia | Uma [chave de acesso](./authentication.md) e a [API](./api.md) |
| Que Claude, ChatGPT, Claude Code ou Cursor leiam | A [conexão MCP](./mcp.md) |
| Que o seu servidor seja avisado quando algo acontece | [Webhooks](./webhooks.md) |
| Visitas ou datas de equipamentos no seu calendário | Um [feed de calendário](./calendar-feed.md) |
| A sua conta protegida enquanto algo disso está ligado | [Dois fatores](./two-factor.md) |

## Limites {/* #limits */}

| Limite | Grátis | Laboratório único | Várias unidades | Plataforma |
|---|---|---|---|---|
| Chaves de acesso | 5 | 25 | 50 | 50 |
| Pedidos à API por dia | 5.000 | 50.000 | 100.000 | 100.000 |
| Endereços de webhook | 3 | 20 | 40 | 40 |
| Aplicativos conectados | 3 | 10 | 25 | 25 |
| Feeds de calendário | 2 | 10 | 20 | 20 |

Uma conta de paciente usa sempre a coluna Grátis. Um membro da equipe usa o plano mais alto entre os dos seus laboratórios.
