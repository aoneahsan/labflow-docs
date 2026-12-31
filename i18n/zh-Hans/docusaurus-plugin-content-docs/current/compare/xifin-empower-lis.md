---
slug: /compare/xifin-empower-lis
title: "从 XiFin Empower LIS 迁移到 LabFlow"
description: "从 XiFin Empower LIS 迁移到 LabFlow：什么能带过来，什么不能，以及它自己的页面在 2026年12月20日给出的价格和功能。"
keywords:
  - XiFin Empower LIS 替代方案
  - 从 XiFin Empower LIS 迁移
  - LabFlow 与 XiFin Empower LIS 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 XiFin Empower LIS 迁移到 LabFlow

面向高检验量、高复杂度、多专业实验室的 SaaS 型 LIS，与 XiFin 的收费周期产品一同销售。 **最近核对：2026年12月20日。** <a href="https://www.xifin.com" target="_blank" rel="noopener noreferrer nofollow">请自行查看 XiFin Empower LIS</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/xifin-empower-lis/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果您在美国经营高检验量、多专业的实验室，希望由同一家供应商提供 LIS 和收费周期管理，并能用到数字病理和语音听写，请选择 XiFin Empower LIS。
- 如果您的实验室规模小，您的患者需要自己的门户，而收费周期管理并不是您要解决的问题，请选择 LabFlow。

## 迁移步骤 {/* #the-move-step-by-step */}

1. **先把您的数据从 XiFin Empower LIS 中取出来。** 在取消任何服务之前，请询问 XiFin Empower LIS 您的数据如何导出；这一点我们没有核实。请保存好这份副本：LabFlow 不会直接读取其中任何内容。
2. **[创建账户](../getting-started/quick-start.md)。** 使用 Google 登录，没有密码需要设置。
3. **[设置实验室](../getting-started/create-or-join-a-laboratory.md)。** 共五步，包括名称、检验科室和时区。
4. **[建立检验目录](../user-guide/test-catalogue.md)**，然后设置[检验组合和参考范围](../user-guide/panels-and-reference-ranges.md)。这些都要手工输入，没有批量导入。
5. **[邀请您的员工](../user-guide/users-and-access.md)**，并为每个人分配角色。
6. **[添加患者](../user-guide/patients.md)**，来一位添加一位。没有患者或过去结果的批量导入，所以此前的内容仍以您的旧系统为档案。
7. **[接收检验申请](../user-guide/orders.md)。** 能发送 HL7 v2 申请消息的系统，可以把消息以文件形式逐个交过来，每个文件成为一份检验申请草稿，具体见[互操作性](../user-guide/interoperability.md)。没有实时接口。
8. **[录入](../user-guide/result-entry.md)并[签发](../user-guide/result-review-and-release.md)一项结果**，用真实样本来做，然后再切换检验台；让两套系统并行运行，直到您信任它为止。

## 先看工作量，再看功能 {/* #check-the-volume-before-the-features */}

Empower LIS 面向专业众多、每日标本量很大的实验室。目前还没有实验室在生产环境中运行 LabFlow，所以没有人能告诉您它在那种规模下表现如何，我们也不会猜测。如果您每天处理数千份标本，请不要计划全面迁移。

较小的外展站点或新的分支机构，则是另一个问题。它可以设置为一家独立的实验室，使用自己的[标本编号](../user-guide/accessioning.md)，主院区保持不变。结果不会自行在两套系统之间流动；已签发的报告可以[导出为 HL7 或 FHIR 文件](../user-guide/interoperability.md)，再载入需要它的地方。语音听写和切片查看留在原系统，XiFin 的账务也一样。

## XiFin Empower LIS 的价格 {/* #xifin-empower-liss-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| XiFin Empower LIS | 仅接受询价 | 仅接受询价；页面上没有价格 | <a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 XiFin Empower LIS。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | XiFin Empower LIS | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 否（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 我们查看的页面中没有说明 | 是 |
| 患者可在线查看自己的结果 | 我们查看的页面中没有说明 | 是。适用于使用 LabFlow 的实验室出具的结果。 |
| 由本人决定谁可以查看记录 | 我们查看的页面中没有说明 | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| 内置质量控制（QC） | 是（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| HL7 或 FHIR 接口 | 我们查看的页面中没有说明 | 部分支持。以文件形式导入和导出。没有实时接口。 |
| 一个账户管理多个院区或分支 | 是（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| Android 应用 | 我们查看的页面中没有说明 | 是 |
| 可在浏览器中使用 | 我们查看的页面中没有说明 | 是 |
| 桌面应用 | 我们查看的页面中没有说明 | 否。目前产品没有桌面应用，只有浏览器和 Android。 |
| 页面上写明备份承诺 | 我们查看的页面中没有说明 | 否。目前没有作出备份或恢复承诺。 |
| 实验室数据分析 | 是（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 离线时仍可继续采样工作 | 我们查看的页面中没有说明 | 是 |
| 由系统通过短信或 WhatsApp 发送报告 | 我们查看的页面中没有说明 | 否。短信链接在手机上打开。系统本身不发送任何消息。 |
| 由供应商托管（云端） | 是（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。仅提供托管服务，不提供本地部署。 |
| 开源 | 我们查看的页面中没有说明 | 否 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
