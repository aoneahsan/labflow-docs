---
slug: /compare/ligolab
title: "从 LigoLab 迁移到 LabFlow"
description: "如何从 LigoLab 迁移到 LabFlow：什么能带过来，什么不能，以及 LigoLab 自己的页面在 2026年12月20日写明的价格和功能。"
keywords:
  - LigoLab 替代方案
  - 从 LigoLab 迁移
  - LabFlow 与 LigoLab 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 LigoLab 迁移到 LabFlow

LIS 与收费周期管理平台，分四个套餐，面向病理、分子和参考实验室，页面上没有价格。 **最近核对：2026年12月20日。** <a href="https://www.ligolab.com" target="_blank" rel="noopener noreferrer nofollow">请自行查看 LigoLab</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/ligolab/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果解剖病理以及一体化的账务和收费周期运营，对您来说比公开价格更重要，而且您的每月预算高于该页面写明的下限，请选择 LigoLab。
- 如果您希望在交谈之前先看到价格，自己从免费套餐开始，之后不经过销售电话就升级到付费套餐，请选择 LabFlow。

## 迁移步骤 {/* #the-move-step-by-step */}

1. **先把您的数据从 LigoLab 中取出来。** 在取消任何服务之前，请询问 LigoLab 您的数据如何导出；这一点我们没有核实。请保存好这份副本：LabFlow 不会直接读取其中任何内容。
2. **[创建账户](../getting-started/quick-start.md)。** 使用 Google 登录，没有密码需要设置。
3. **[设置实验室](../getting-started/create-or-join-a-laboratory.md)。** 共五步，包括名称、检验科室和时区。
4. **[建立检验目录](../user-guide/test-catalogue.md)**，然后设置[检验组合和参考范围](../user-guide/panels-and-reference-ranges.md)。这些都要手工输入，没有批量导入。
5. **[邀请您的员工](../user-guide/users-and-access.md)**，并为每个人分配角色。
6. **[添加患者](../user-guide/patients.md)**，来一位添加一位。没有患者或过去结果的批量导入，所以此前的内容仍以您的旧系统为档案。
7. **[接收检验申请](../user-guide/orders.md)。** 能发送 HL7 v2 申请消息的系统，可以把消息以文件形式逐个交过来，每个文件成为一份检验申请草稿，具体见[互操作性](../user-guide/interoperability.md)。没有实时接口。
8. **[录入](../user-guide/result-entry.md)并[签发](../user-guide/result-review-and-release.md)一项结果**，用真实样本来做，然后再切换检验台；让两套系统并行运行，直到您信任它为止。

## 先把账务与检验台分开 {/* #split-the-billing-from-the-bench-first */}

LigoLab 把实验室与收入周期放在一起，所以迁移意味着要决定后一半放到哪里。LabFlow 记录[账单、付款和理赔](../user-guide/billing.md)，包括拒付及其申诉，每一项都由人输入。它不向付款方提交任何内容。如果您的理赔申请目前以电子方式送出，请在动检验台之前先安排好账务服务。

然后看看您做哪些工作。由蜡块和玻片构成的病理病例，在 LabFlow 中没有位置；它的[切片查看器](../user-guide/interoperability.md#slide-viewer)每份标本只保存一张上传的图像，仅此而已。两类工作都有的机构，可以先迁移常规生化和血液学，组织病理留在原处，并就 LabFlow 专门针对的那部分来评判它的[签发关卡](../user-guide/result-review-and-release.md)。

## LigoLab 的价格 {/* #ligolabs-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| Essential, Professional, Advanced, Enterprise | 仅接受询价 | 仅接受询价。页面写道：如果您目前的预算低于每月 $2,000，我们现在可能不适合您 | <a href="https://www.ligolab.com/tiers-overview" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 LigoLab。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | LigoLab | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 否（<a href="https://www.ligolab.com/tiers-overview" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 我们查看的页面中没有说明 | 是 |
| 患者可在线查看自己的结果 | 是（<a href="https://www.ligolab.com/tiers-overview" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。适用于使用 LabFlow 的实验室出具的结果。 |
| 由本人决定谁可以查看记录 | 我们查看的页面中没有说明 | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| 内置质量控制（QC） | 是（<a href="https://www.ligolab.com/tiers-overview" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| HL7 或 FHIR 接口 | 我们查看的页面中没有说明 | 部分支持。以文件形式导入和导出。没有实时接口。 |
| 一个账户管理多个院区或分支 | 是（<a href="https://www.ligolab.com/tiers-overview" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| Android 应用 | 我们查看的页面中没有说明 | 是 |
| 可在浏览器中使用 | 我们查看的页面中没有说明 | 是 |
| 桌面应用 | 我们查看的页面中没有说明 | 否。目前产品没有桌面应用，只有浏览器和 Android。 |
| 页面上写明备份承诺 | 我们查看的页面中没有说明 | 否。目前没有作出备份或恢复承诺。 |
| 实验室数据分析 | 我们查看的页面中没有说明 | 是 |
| 离线时仍可继续采样工作 | 我们查看的页面中没有说明 | 是 |
| 由系统通过短信或 WhatsApp 发送报告 | 我们查看的页面中没有说明 | 否。短信链接在手机上打开。系统本身不发送任何消息。 |
| 由供应商托管（云端） | 我们查看的页面中没有说明 | 是。仅提供托管服务，不提供本地部署。 |
| 开源 | 我们查看的页面中没有说明 | 否 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
