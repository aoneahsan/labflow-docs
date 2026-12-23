---
sidebar_position: 2
slug: /developers/authentication/
sidebar_label: "Chaves de acesso"
title: "Chaves de acesso para a API do LabFlow"
description: "Crie uma chave de acesso do LabFlow, só de leitura, veja-a de novo até dez minutos depois do login e respeite os limites. A da equipe segue a sua função."
keywords:
  - api do labflow
  - api de laboratório
image: /img/labflow-social-card.png
---

# Chaves de acesso

**Uma chave de acesso permite que o seu próprio script leia o LabFlow como você.** Ela começa com `lf_pat_`, vai no cabeçalho `Authorization` e só pode ler.

## Como criar uma? {/* #how-do-you-make-one */}

1. Pacientes: **Acesso e aplicativos**, no portal. Equipe: **Configurações → Aplicativos e assistentes**.
2. Escolha **Criar uma chave** e dê a ela o nome do lugar onde vai ficar.
3. Marque o que ela pode ler. A equipe só vê as áreas que a própria função abre no LabFlow.
4. Escolha 30, 90 ou 365 dias, ou sem vencimento. O LabFlow envia um e-mail sete dias antes de a chave vencer.
5. Copie-a. O LabFlow a mostra inteira só desta vez.

## Dá para ver uma chave de novo? {/* #can-you-see-a-key-again */}

Até **dez minutos depois do login**, sim. Depois disso, o LabFlow pede que você entre de novo e, com os dois fatores ligados, um código. Um navegador lembrado nunca vale aqui.

## Escopos {/* #scopes */}

| Escopo | Quem | O que lê |
|---|---|---|
| `reports:read` | Pacientes | Os seus laudos liberados e os resultados deles |
| `orders:read` | Pacientes | Os seus pedidos e as suas visitas agendadas |
| `invoices:read` | Pacientes | As suas faturas e as linhas delas |
| `workload:read` | Equipe | Amostras recebidas, resultados liberados e mediana do tempo de entrega, em contagens |
| `qc:read` | Equipe | Materiais e corridas de controle, com as regras de Westgard que cada uma disparou |
| `equipment:read` | Equipe | Equipamentos, a situação e as datas de calibração e manutenção |
| `inventory:read` | Equipe | Itens de estoque, lotes e pontos de reposição |
| `catalogue:read` | Equipe | Exames, intervalos de referência e painéis |

## Substituir e remover {/* #replace-and-remove */}

**Substituir** dá uma chave nova e mantém a antiga funcionando por 24 horas. **Remover** encerra uma chave na hora.

## Limites de uso e erros {/* #rate-limits-and-errors */}

Cada chave pode enviar **120 pedidos por minuto**, e a sua conta tem um total por dia definido pelo plano. Os cabeçalhos `RateLimit-*` dizem em que ponto você está; passado um limite, a API responde `429` com `Retry-After`. Todo erro tem a mesma forma:

```json
{ "error": { "code": "scope_required", "message": "This credential needs the qc:read permission.", "details": { "scope": "qc:read" }, "correlation_id": "req_…" } }
```

Programe com base em `code`. Cite o `correlation_id` se escrever para nós sobre um pedido.
