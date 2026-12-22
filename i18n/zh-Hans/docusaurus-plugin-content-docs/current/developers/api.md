---
sidebar_position: 3
slug: /developers/api/
title: "LabFlow API"
description: "LabFlow 的只读 REST API：基础地址、OpenAPI 3.1 文件、患者和员工各能读取哪些资源，以及如何用游标分页逐页读取。"
keywords:
  - labflow api
  - 实验室 API
image: /img/labflow-social-card.png
---

# LabFlow API

**只读的 REST API，由一份根据其运行代码生成的 OpenAPI 文件完整描述。**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## 参考资料 {/* #reference */}

| 文件 | 地址 |
|---|---|
| OpenAPI 3.1，JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| 同样内容，Markdown 格式 | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## 资源 {/* #resources */}

每个资源只应答 `GET`：一个列表，以及按 id 读取的一条记录。

| 适用于 | 资源 |
|---|---|
| 患者 | `reports`、`report_results`、`orders`、`my_visits`、`invoices`、`invoice_lines` |
| 员工 | `workload`、`qc_materials`、`qc_runs`、`equipment`、`equipment_due`、`stock_items`、`stock_lots`、`tests`、`reference_ranges`、`panels` |

员工资源由不能识别患者身份的列构成：工作量按实验室、日期和检验科室以计数和分钟中位数给出，从不以某份标本的数据行给出。

## 分页 {/* #pagination */}

列表**每页返回 20 行**，**最多 50 行**。后面还有内容时，会设置 `meta.next_cursor`；请把它作为 `cursor` 传回。限额和错误在[访问密钥](./authentication.md#rate-limits-and-errors)中。
