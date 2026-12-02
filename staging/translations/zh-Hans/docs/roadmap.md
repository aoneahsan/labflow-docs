---
sidebar_position: 90
slug: /roadmap
sidebar_label: 状态与限制
title: 状态与限制：尚未提供的功能
description: LabFlow 的现状：计划中的产品领域已经建成，网页应用已上线，Android 应用已在 Google Play 发布，银行卡付款已启用。本页列出尚未提供的功能及 LabFlow 不作出的合规声明。
keywords:
  - LabFlow 状态
  - LabFlow 路线图
  - 实验室系统限制
  - 尚未提供的功能
image: /img/labflow-social-card.png
---

# 状态与限制：尚未提供的功能

**LabFlow 计划中的产品领域均已建成，网页应用已在 [labflow.aoneahsan.com](https://labflow.aoneahsan.com) 上线。**[用户指南](./user-guide/overview.md)逐项说明。本页列出仍在收尾的工作、尚未提供的功能，以及 LabFlow 不作出的声明。

## 已建成，仍待完成

| 领域 | 当前状态 |
|---|---|
| **Android 应用** | 已在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) 发布。下一版本 2.8.0 已构建，等待发布。参见 [Android 应用](./getting-started/android-app.md) |
| **银行卡付款** | 已启用。实验室所有者可以在网站的“设置 → 套餐与账单”中，用银行卡购买“单一实验室”或“多站点”套餐；参见[设置](./user-guide/settings.md) |
| **API、MCP 和 Webhook** | 已提供访问密钥、OpenAPI 文档和按权限限定的读取接口。[开发者指南](./developers/index.md)说明每种连接可访问的内容 |

## 经常被误认为已有的功能

其中一些功能曾被旧版网站错误声称提供。目前以下声明均不成立。

| 声明 | 状态 |
|---|---|
| 与分析仪、电子病历或医院系统实时连接的 HL7、ASTM 或 FHIR 接口 | **尚未提供。** 可通过文件[导入和导出 HL7 v2 与 FHIR R4](./user-guide/interoperability.md)，但不会自动收发数据 |
| 经过 Epic、Cerner 等电子病历厂商验证的映射 | **尚未提供，也从未得到**任何厂商验证 |
| iOS 应用 | **尚未提供，也没有计划** |
| 浏览器扩展或电子病历插件 | **尚未提供** |
| 在患者门户内支付账单 | **不提供。** 患者可以告知实验室付款意向；账单支付在 LabFlow 之外安排。实验室所有者可在网页版“设置 → 套餐与账单”中购买套餐 |
| 向公共卫生机构报告法定传染病 | **尚未提供。** 人群页面只统计数量，不提交报告 |
| 症状检查器或诊断建议 | **设计上不提供。** 参见[远程医疗](./user-guide/research-population-telemedicine.md#telemedicine) |
| 全切片成像 | **尚未提供。** 切片查看器每份样本只包含一张上传的图片 |
| 机器学习或预测分析 | **尚未提供，也没有计划。** LabFlow 使用的规则仅对已记录数据进行算术计算，产品会明确说明 |
| 患者对账单 | **本页不声称提供** |
| 21 CFR Part 11 验证文件包 | **尚未提供。** 审计轨迹和版本记录已经存在，文件包尚无 |
| HIPAA 合规、FDA 批准、CAP 或 CLIA 认可、SOC 2 | **均不声称具备。** LabFlow 注重健康数据保护；参见[如实说明合规情况](./intro.md#on-compliance-said-honestly) |
| 本地部署、专用 VPC、BAA 协议或全天候电话支持 | **均不提供** |

## 存在但不会写入的两种结果状态

`result_status` 包含八个值，应用目前可使用其中六个。**`preliminary` 和 `validated` 存在，但没有任何界面会写入这两个值**：它们保留在词汇和筛选器中，因为相关工作流确实存在。本页明确说明这一点，而不是悄悄删除它们。

实际使用的状态见[结果复核与发布](./user-guide/result-review-and-release.md)。
