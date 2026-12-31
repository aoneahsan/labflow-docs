---
sidebar_position: 90
slug: /roadmap
sidebar_label: 状态与限制
title: 状态与限制——哪些尚未开发
description: "LabFlow 的现状：计划中的每个区域都已开发，网页应用已上线，Android 应用在 Google Play 上。这里写明哪些尚未开发，以及 LabFlow 不作哪些声明。"
keywords:
  - LabFlow 状态
  - LabFlow 路线图
  - LIMS 局限
  - 尚未开发
image: /img/labflow-social-card.png
---

# 状态与限制——哪些尚未开发

**为 LabFlow 计划的每个产品区域都已开发，网页应用已在 [labflow.aoneahsan.com](https://labflow.aoneahsan.com) 上线。** [用户指南](./user-guide/overview.md)逐一作了说明。本页列出仍在完善的部分、尚未开发的部分，以及 LabFlow 不作的声明。

## 最新的部分，以及各自的现状 {/* #built-not-yet-finished */}

| 区域 | 现状 |
|---|---|
| **Android 应用** | 已在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) 上架。每个新版本在网站更新之后在那里发布。请看 [Android 应用](./getting-started/android-app.md) |
| **银行卡付款** | 已开启。实验室所有者在网站的“设置 → 套餐与账单”中用银行卡支付“单一实验室”或“多院区”套餐；请看[设置](./user-guide/settings.md) |
| **API、MCP 和 webhook** | 已发布，带有访问密钥、OpenAPI 文档和限定范围的读取。每种连接能触及什么，请看[开发者指南](./developers/index.md) |

## 常被以为存在的功能 {/* #things-frequently-assumed-to-exist */}

其中有几项之所以列出，是因为本网站的早期版本曾经声称具备。今天没有一项属实。

| 说法 | 现状 |
|---|---|
| 读取患者记录的 AI | **尚未开发。** [AI 帮助](./user-guide/ai-help.md)处理的是操作规程和关于 LabFlow 的问题，从不会得到患者、检验申请、标本或结果 |
| 与分析仪、电子病历或医院系统的 HL7、ASTM 或 FHIR 实时接口 | **尚未开发。** HL7 v2 和 FHIR R4 [以文件形式导出和导入](./user-guide/interoperability.md)；没有任何内容会自动发送或接收；结果也可以[从分析仪导出的文件](./user-guide/result-entry.md#results-from-an-analysers-file)录入 |
| 经过验证的电子病历厂商映射（Epic、Cerner 等） | **尚未开发，也从未**针对任何电子病历厂商**做过验证** |
| iOS 应用 | **尚未开发，也没有计划** |
| 浏览器扩展或电子病历插件 | **尚未开发** |
| 在患者门户中支付账单 | **不提供。** 患者可以告诉实验室自己打算付款；账单的付款在 LabFlow 之外安排。实验室所有者可以在网页版的“设置 → 套餐与账单”中购买套餐 |
| 向公共卫生机构报告法定传染病 | **尚未开发。** 人群健康页面只计数，不提交任何内容 |
| 症状自查或任何诊断建议 | **设计上就拒绝提供。** 请看[远程医疗](./user-guide/research-population-telemedicine.md#telemedicine) |
| 全玻片成像 | **尚未开发。** 玻片阅览器每份标本只保存一张上传的图片 |
| 机器学习或预测分析 | **尚未开发，也不打算开发。** LabFlow 评估规则时，都是对已记录数据的算术，产品也这样写明 |
| 患者对账单 | **这里不作声明** |
| Part 11 验证文件 | **尚未开发。** 审计记录和版本管理已经具备，成套的验证文件还没有 |
| HIPAA 合规、FDA 许可、CAP 或 CLIA 认可、SOC 2 | **不作声明。** LabFlow 在设计上考虑 HIPAA 要求——请看[关于合规](./intro.md#on-compliance-said-honestly) |
| 本地部署、专用 VPC、BAA、全天候电话支持 | **不提供** |

## 存在却从不写入的两种结果状态 {/* #two-result-statuses-that-exist-but-are-never-written */}

`result_status` 词汇表中有八个值。其中六个可以从应用中到达。**`preliminary` 和 `validated` 存在，但没有任何界面会写入**——它们之所以在词汇表和筛选条件中，是因为它们所属的工作流程是真实的。没有界面能产生的状态，在这里写明，而不是悄悄移除。

正在使用的状态，请看[结果复核与签发](./user-guide/result-review-and-release.md)。

已完成的内容按日期记在[更新日志](./changelog.md)中。如果您正在 LabFlow 与现有系统之间权衡，[迁移指南](./compare/index.md)写明了您会放弃什么。
