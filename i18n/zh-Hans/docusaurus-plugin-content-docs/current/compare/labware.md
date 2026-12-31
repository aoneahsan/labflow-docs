---
slug: /compare/labware
title: "从 LabWare LIMS 迁移到 LabFlow"
description: "从 LabWare LIMS 迁移到 LabFlow：什么能带过来，什么不能，以及 LabWare LIMS 自己的页面在 2026年12月20日给出的价格和功能。"
keywords:
  - LabWare LIMS 替代方案
  - 从 LabWare LIMS 迁移
  - LabFlow 与 LabWare LIMS 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 LabWare LIMS 迁移到 LabFlow

面向各行业实验室的企业级 LIMS，以 LabWare SaaS、LabWare Hosted 或部署在您自己的云上的方式提供，应用商店中有移动应用。 **最近核对：2026年12月20日。** <a href="https://www.labware.com" target="_blank" rel="noopener noreferrer nofollow">请自行查看 LabWare LIMS</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/labware/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果您是企业级实验室，无论是否为临床实验室，需要按自身工作流程配置的 LIMS、大规模的仪器接口，并能选择部署位置，请选择 LabWare。
- 如果您经营小型临床实验室，需要面向患者的门户而不是面向相关方的门户，并且更愿意直接看到价格而不是申请演示，请选择 LabFlow。

## 迁移步骤 {/* #the-move-step-by-step */}

1. **先把您的数据从 LabWare LIMS 中取出来。** 在取消任何服务之前，请询问 LabWare LIMS 您的数据如何导出；这一点我们没有核实。请保存好这份副本：LabFlow 不会直接读取其中任何内容。
2. **[创建账户](../getting-started/quick-start.md)。** 使用 Google 登录，没有密码需要设置。
3. **[设置实验室](../getting-started/create-or-join-a-laboratory.md)。** 共五步，包括名称、检验科室和时区。
4. **[建立检验目录](../user-guide/test-catalogue.md)**，然后设置[检验组合和参考范围](../user-guide/panels-and-reference-ranges.md)。这些都要手工输入，没有批量导入。
5. **[邀请您的员工](../user-guide/users-and-access.md)**，并为每个人分配角色。
6. **[添加患者](../user-guide/patients.md)**，来一位添加一位。没有患者或过去结果的批量导入，所以此前的内容仍以您的旧系统为档案。
7. **[接收检验申请](../user-guide/orders.md)。** 能发送 HL7 v2 申请消息的系统，可以把消息以文件形式逐个交过来，每个文件成为一份检验申请草稿，具体见[互操作性](../user-guide/interoperability.md)。没有实时接口。
8. **[录入](../user-guide/result-entry.md)并[签发](../user-guide/result-review-and-release.md)一项结果**，用真实样本来做，然后再切换检验台；让两套系统并行运行，直到您信任它为止。

## 写下您实际使用的配置 {/* #write-down-the-configuration-you-actually-use */}

一套 LabWare 系统通常是多年逐步调整而成的，单位里没有人记得全部细节。在做任何事之前，先列出员工上个月用到的工作流程、计算字段和审批。清单上的大部分不会重建，因为 LabFlow 的工作顺序是固定的：申请、采集、登记、结果、复核、签发。

您要设置的是内容。检验科室从九个选项中选择，检验项目及其方法录入[检验目录](../user-guide/test-catalogue.md)，谁可以签发什么则是[每个人的签发权限](../user-guide/users-and-access.md)。清单上凡是不属于这几类的，都是留在原系统的理由。还请核对您的数据政策：LabFlow 由我们托管，不能安装在您自己的服务器上，无论 LabWare 现在以哪种方式为您运行。

## LabWare LIMS 的价格 {/* #labware-limss-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| LabWare LIMS | 仅接受询价 | 仅接受询价（Request Demo）；页面上没有价格 | <a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 LabWare LIMS。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | LabWare LIMS | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 否（<a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 我们查看的页面中没有说明 | 是 |
| 患者可在线查看自己的结果 | 部分（<a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。适用于使用 LabFlow 的实验室出具的结果。 |
| 由本人决定谁可以查看记录 | 我们查看的页面中没有说明 | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| 内置质量控制（QC） | 是（<a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| HL7 或 FHIR 接口 | 我们查看的页面中没有说明 | 部分支持。以文件形式导入和导出。没有实时接口。 |
| 一个账户管理多个院区或分支 | 是（<a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| Android 应用 | 是（<a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 可在浏览器中使用 | 我们查看的页面中没有说明 | 是 |
| 桌面应用 | 我们查看的页面中没有说明 | 否。目前产品没有桌面应用，只有浏览器和 Android。 |
| 页面上写明备份承诺 | 我们查看的页面中没有说明 | 否。目前没有作出备份或恢复承诺。 |
| 实验室数据分析 | 是（<a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 离线时仍可继续采样工作 | 我们查看的页面中没有说明 | 是 |
| 由系统通过短信或 WhatsApp 发送报告 | 我们查看的页面中没有说明 | 否。短信链接在手机上打开。系统本身不发送任何消息。 |
| 由供应商托管（云端） | 是（<a href="https://www.labware.com/lims" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。仅提供托管服务，不提供本地部署。 |
| 开源 | 我们查看的页面中没有说明 | 否 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
