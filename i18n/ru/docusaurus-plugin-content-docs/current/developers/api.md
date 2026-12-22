---
sidebar_position: 3
slug: /developers/api/
title: "API LabFlow"
description: "REST API LabFlow только для чтения: базовый адрес, файл OpenAPI 3.1, какие ресурсы могут читать пациенты и сотрудники и как листать страницы с помощью курсора."
keywords:
  - api labflow
  - api лаборатории
image: /img/labflow-social-card.png
---

# API LabFlow

**REST API только для чтения. Его целиком описывает файл OpenAPI, созданный из того кода, который и работает.**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## Справочник {/* #reference */}

| Файл | Адрес |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| То же в Markdown | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## Ресурсы {/* #resources */}

Каждый ресурс отвечает только на `GET`: список и одна запись по идентификатору.

| Для кого | Ресурсы |
|---|---|
| Пациенты | `reports`, `report_results`, `orders`, `my_visits`, `invoices`, `invoice_lines` |
| Сотрудники | `workload`, `qc_materials`, `qc_runs`, `equipment`, `equipment_due`, `stock_items`, `stock_lots`, `tests`, `reference_ranges`, `panels` |

Ресурсы для сотрудников собраны из столбцов, по которым нельзя узнать пациента: нагрузка приходит числами и медианой
в минутах по лаборатории, дню и отделу, а не строками об образцах.

## Постраничная выдача {/* #pagination */}

Список возвращает **20 строк на страницу**, **самое большее — 50**. Если есть ещё, заполнено поле `meta.next_cursor`;
отправьте его обратно как `cursor`. Ограничения и ошибки описаны на странице [«Ключи доступа»](./authentication.md#rate-limits-and-errors).
