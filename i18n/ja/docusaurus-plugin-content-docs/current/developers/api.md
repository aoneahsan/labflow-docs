---
sidebar_position: 3
slug: /developers/api/
title: "LabFlow API"
description: "LabFlowの読み取り専用REST APIです。基本のアドレス、OpenAPI 3.1ファイル、患者とスタッフが読めるリソース、カーソルを使ったページ送りを説明します。"
keywords:
  - LabFlow API
  - 検査室のAPI
image: /img/labflow-social-card.png
---

# LabFlow API

**読み取り専用のREST APIです。実際に動くコードから作ったOpenAPIファイルに、すべてが書かれています。**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## リファレンス {/* #reference */}

| ファイル | アドレス |
|---|---|
| OpenAPI 3.1、JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| 同じ内容のMarkdown | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## リソース {/* #resources */}

どのリソースも`GET`だけに応えます。一覧と、IDを指定した1件です。

| 対象 | リソース |
|---|---|
| 患者 | `reports`、`report_results`、`orders`、`my_visits`、`invoices`、`invoice_lines` |
| スタッフ | `workload`、`qc_materials`、`qc_runs`、`equipment`、`equipment_due`、`stock_items`、`stock_lots`、`tests`、`reference_ranges`、`panels` |

スタッフ向けのリソースは、患者を特定できない列だけで作っています。作業量は、検査室、日付、部門ごとの件数と所要時間の中央値（分）で返り、検体ごとの行になることは決してありません。

## ページ送り {/* #pagination */}

一覧は**1ページ20行**、**最大50行**を返します。続きがあるときは`meta.next_cursor`が入るので、`cursor`として送り返してください。制限とエラーは[アクセスキー](./authentication.md#rate-limits-and-errors)で説明しています。
