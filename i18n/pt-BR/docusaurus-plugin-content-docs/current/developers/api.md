---
sidebar_position: 3
slug: /developers/api/
title: "A API do LabFlow"
description: "A API REST do LabFlow, somente de leitura: o endereço base, o arquivo OpenAPI 3.1, os recursos que pacientes e equipe podem ler e como funciona a paginação."
keywords:
  - api do labflow
  - api de laboratório
image: /img/labflow-social-card.png
---

# A API do LabFlow

**Uma API REST somente de leitura, descrita por inteiro em um arquivo OpenAPI gerado a partir do código que ela executa.**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## Referência {/* #reference */}

| Arquivo | Endereço |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| O mesmo, em Markdown | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## Recursos {/* #resources */}

Todo recurso responde só a `GET`: uma lista, e um registro pelo id.

| Para | Recursos |
|---|---|
| Pacientes | `reports`, `report_results`, `orders`, `my_visits`, `invoices`, `invoice_lines` |
| Equipe | `workload`, `qc_materials`, `qc_runs`, `equipment`, `equipment_due`, `stock_items`, `stock_lots`, `tests`, `reference_ranges`, `panels` |

Os recursos da equipe são montados com colunas que não podem identificar um paciente: a carga de trabalho sai como contagens e medianas em minutos por laboratório, dia e setor, nunca como linhas sobre uma amostra.

## Paginação {/* #pagination */}

As listas devolvem **20 linhas por página**, **50 no máximo**. Quando há mais, `meta.next_cursor` vem preenchido; envie-o de volta como `cursor`. Os limites e os erros estão em [Chaves de acesso](./authentication.md#rate-limits-and-errors).
