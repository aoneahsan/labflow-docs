---
slug: /compare/cloudpos-laboratory
title: "从 CloudPOS 迁移到 LabFlow"
description: "从 CloudPOS Medical Laboratory Software 迁移到 LabFlow：什么能带过来，什么不能，以及截至 2026年12月20日的价格和功能。"
keywords:
  - CloudPOS Medical Laboratory Software 替代方案
  - 从 CloudPOS Medical Laboratory Software 迁移
  - LabFlow 与 CloudPOS Medical Laboratory Software 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 CloudPOS Medical Laboratory Software 迁移到 LabFlow

巴基斯坦的实验室收银与管理系统，面向诊断和病理实验室，包含账务、多分支管理、通过 WhatsApp 和短信发送报告，以及 FBR 税务对接。 **最近核对：2026年12月20日。** <a href="https://cloudpos.pk" target="_blank" rel="noopener noreferrer nofollow">请自行查看 CloudPOS Medical Laboratory Software</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/cloudpos-laboratory/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果您的巴基斯坦实验室首先需要的是账务、FBR 和省级税务对接，以及通过 WhatsApp 发送报告，而且本地供应商加演示通话的方式适合您，请选择 CloudPOS。
- 如果您需要的是临床记录本身：签发关卡、质量控制、每份标本的流转记录，以及由患者自己保留的门户，价格写在页面上，并可从免费套餐开始，请选择 LabFlow。

按 CloudPOS Medical Laboratory Software 自己的页面所述，您将失去：

- 页面上写明备份承诺。在 LabFlow 中：目前没有作出备份或恢复承诺。
- 由系统通过短信或 WhatsApp 发送报告。在 LabFlow 中：短信链接在手机上打开。系统本身不发送任何消息。

## 迁移步骤 {/* #the-move-step-by-step */}

1. **先把您的数据从 CloudPOS Medical Laboratory Software 中取出来。** 在取消任何服务之前，请询问 CloudPOS Medical Laboratory Software 您的数据如何导出；这一点我们没有核实。请保存好这份副本：LabFlow 不会直接读取其中任何内容。
2. **[创建账户](../getting-started/quick-start.md)。** 使用 Google 登录，没有密码需要设置。
3. **[设置实验室](../getting-started/create-or-join-a-laboratory.md)。** 共五步，包括名称、检验科室和时区。
4. **[建立检验目录](../user-guide/test-catalogue.md)**，然后设置[检验组合和参考范围](../user-guide/panels-and-reference-ranges.md)。这些都要手工输入，没有批量导入。
5. **[邀请您的员工](../user-guide/users-and-access.md)**，并为每个人分配角色。
6. **[添加患者](../user-guide/patients.md)**，来一位添加一位。没有患者或过去结果的批量导入，所以此前的内容仍以您的旧系统为档案。
7. **[接收检验申请](../user-guide/orders.md)。** 能发送 HL7 v2 申请消息的系统，可以把消息以文件形式逐个交过来，每个文件成为一份检验申请草稿，具体见[互操作性](../user-guide/interoperability.md)。没有实时接口。
8. **[录入](../user-guide/result-entry.md)并[签发](../user-guide/result-review-and-release.md)一项结果**，用真实样本来做，然后再切换检验台；让两套系统并行运行，直到您信任它为止。

## 收银照旧，更换检验台 {/* #keep-the-till-change-the-bench */}

CloudPOS 负责前台柜面的事务：账单、分店，以及向 FBR 和各省税务机关申报税务。LabFlow 没有与任何国家的税务系统集成。如果您今天的税务发票由同一个界面打印，您就需要为此保留 CloudPOS 或另一套收银系统，并另行录入就诊中属于实验室的部分。

检验台换来的是对签发的控制。每个检验项目都可以设置必须确认收到的[危急值](../user-guide/test-catalogue.md)，每个[质控分析批](../user-guide/quality-control.md)都按该质控品自身的统计数据判断。报告不再自动通过 WhatsApp 发出，所以请提前告诉患者如何[打开自己的报告](../user-guide/patient-portal.md)。如果有多家分支机构，请看多院区套餐：它对整个机构收一个价，不按分支机构逐一收费。

## CloudPOS Medical Laboratory Software 的价格 {/* #cloudpos-medical-laboratory-softwares-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| CloudPOS Medical Laboratory Software | 仅接受询价 | 仅接受询价（Book a Free Demo）；页面上没有价格 | <a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 CloudPOS Medical Laboratory Software。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | CloudPOS Medical Laboratory Software | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 否（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 我们查看的页面中没有说明 | 是 |
| 患者可在线查看自己的结果 | 我们查看的页面中没有说明 | 是。适用于使用 LabFlow 的实验室出具的结果。 |
| 由本人决定谁可以查看记录 | 我们查看的页面中没有说明 | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| 内置质量控制（QC） | 我们查看的页面中没有说明 | 是 |
| HL7 或 FHIR 接口 | 我们查看的页面中没有说明 | 部分支持。以文件形式导入和导出。没有实时接口。 |
| 一个账户管理多个院区或分支 | 是（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| Android 应用 | 我们查看的页面中没有说明 | 是 |
| 可在浏览器中使用 | 部分（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 桌面应用 | 我们查看的页面中没有说明 | 否。目前产品没有桌面应用，只有浏览器和 Android。 |
| 页面上写明备份承诺 | 是（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 否。目前没有作出备份或恢复承诺。 |
| 实验室数据分析 | 部分（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 离线时仍可继续采样工作 | 部分（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 由系统通过短信或 WhatsApp 发送报告 | 是（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 否。短信链接在手机上打开。系统本身不发送任何消息。 |
| 由供应商托管（云端） | 是（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。仅提供托管服务，不提供本地部署。 |
| 开源 | 我们查看的页面中没有说明 | 否 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
