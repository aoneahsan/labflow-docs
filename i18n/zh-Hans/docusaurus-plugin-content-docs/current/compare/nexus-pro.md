---
slug: /compare/nexus-pro
title: "从 Nexus Pro LIMS 迁移到 LabFlow"
description: "从 Nexus Pro LIMS 迁移到 LabFlow：什么能带过来，什么不能，以及它自己的页面在 2026年12月20日给出的价格和功能。"
keywords:
  - Nexus Pro LIMS 替代方案
  - 从 Nexus Pro LIMS 迁移
  - LabFlow 与 Nexus Pro LIMS 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 Nexus Pro LIMS 迁移到 LabFlow

BITLOGIX 面向诊断实验室的 LIMS，以卢比定价：Nexus Pro Cloud 有免费套餐和按月套餐，本地部署版需询价，并有供患者、临床医生和取样骑手使用的移动应用。 **最近核对：2026年12月20日。** <a href="https://www.nexusprolims.com" target="_blank" rel="noopener noreferrer nofollow">请自行查看 Nexus Pro LIMS</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/nexus-pro/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果您希望除云端之外还可以本地部署，实验室之外还有放射科模块，并由系统通过短信、WhatsApp 和电子邮件发送报告，请选择 Nexus Pro。
- 如果您希望失败的质控分析批能拦住在该批测得的结果，希望免费套餐保留十二个月的记录（对方的 Freemium 保留九十天），并希望记录由患者掌控、而不只是一个报告渠道，请选择 LabFlow。

按 Nexus Pro LIMS 自己的页面所述，您将失去：

- 由系统通过短信或 WhatsApp 发送报告。在 LabFlow 中：短信链接在手机上打开。系统本身不发送任何消息。

## 迁移步骤 {/* #the-move-step-by-step */}

1. **先把您的数据从 Nexus Pro LIMS 中取出来。** 在取消任何服务之前，请询问 Nexus Pro LIMS 您的数据如何导出；这一点我们没有核实。请保存好这份副本：LabFlow 不会直接读取其中任何内容。
2. **[创建账户](../getting-started/quick-start.md)。** 使用 Google 登录，没有密码需要设置。
3. **[设置实验室](../getting-started/create-or-join-a-laboratory.md)。** 共五步，包括名称、检验科室和时区。
4. **[建立检验目录](../user-guide/test-catalogue.md)**，然后设置[检验组合和参考范围](../user-guide/panels-and-reference-ranges.md)。这些都要手工输入，没有批量导入。
5. **[邀请您的员工](../user-guide/users-and-access.md)**，并为每个人分配角色。
6. **[添加患者](../user-guide/patients.md)**，来一位添加一位。没有患者或过去结果的批量导入，所以此前的内容仍以您的旧系统为档案。
7. **[接收检验申请](../user-guide/orders.md)。** 能发送 HL7 v2 申请消息的系统，可以把消息以文件形式逐个交过来，每个文件成为一份检验申请草稿，具体见[互操作性](../user-guide/interoperability.md)。没有实时接口。
8. **[录入](../user-guide/result-entry.md)并[签发](../user-guide/result-review-and-release.md)一项结果**，用真实样本来做，然后再切换检验台；让两套系统并行运行，直到您信任它为止。

## 两个免费套餐，计量方式不同 {/* #two-free-plans-counted-differently */}

Nexus Pro 现在把价格写在页面上，每个产品都有免费套餐，所以请先比较两个免费套餐各包含什么。Nexus Pro 的 Freemium 允许三个中心、每天十个病例，数据保存 90 天。LabFlow 的免费套餐允许一个院区、每月 2,000 项检验，记录保留 12 个月，之后变为只读。病例与检验项目是不同的单位，所以选择之前，请把您自己平常一周的工作量按两种方式各数一遍。免费套餐之上，Nexus Pro 的 Standard 是每月 PKR 7,999，外加每个病例 PKR 2；LabFlow 的[付费套餐](https://labflow.aoneahsan.com/pricing/)是以美元计的固定月价，不按检验项目另外收费。

有些东西不会随您过来。Nexus Pro 可以连接分析仪，而在 LabFlow 中由您的员工录入结果。Nexus Pro 可以在您自己的服务器上运行，LabFlow 只提供托管。实验室里还必须有人负责[检验目录](../user-guide/test-catalogue.md)，而这个人需要几天不受打扰的时间，所以请先选定人，再选日期。

上门采样的衔接较为顺利。采血员使用 [Android 应用](../getting-started/android-app.md)工作，没有信号时也能记录上门采样，而且只有被指派的人才能看到地址。[上门采样如何进行](../user-guide/home-collection.md)介绍了它可能处于的九种状态。关闭 Nexus Pro 账户之前，请询问记录此后还能读取多久。对于 Freemium，页面写明数据保存 90 天。

## Nexus Pro LIMS 的价格 {/* #nexus-pro-limss-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| Freemium（Nexus Pro Cloud） | 免费 | 免费，没有时间限制；3 个中心，每天 10 个病例，数据保留 90 天，电子邮件支持 | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Standard（Nexus Pro Cloud） | 每月 PKR 7,999 | 另加每个病例 PKR 2；15 天免费试用，不需要银行卡；中心和病例数量不限 | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Premium | 仅接受询价 | 仅接受询价（按您的机构定制报价）；云端或本地部署；按病例数量定价 | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Nexus Pro On-Prem | 仅接受询价 | 仅接受询价（Custom Pricing）；部署在您自己的服务器上 | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 Nexus Pro LIMS。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | Nexus Pro LIMS | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 是（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 是（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 患者可在线查看自己的结果 | 是（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。适用于使用 LabFlow 的实验室出具的结果。 |
| 由本人决定谁可以查看记录 | 我们查看的页面中没有说明 | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| 内置质量控制（QC） | 我们查看的页面中没有说明 | 是 |
| HL7 或 FHIR 接口 | 我们查看的页面中没有说明 | 部分支持。以文件形式导入和导出。没有实时接口。 |
| 一个账户管理多个院区或分支 | 部分（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| Android 应用 | 部分（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 可在浏览器中使用 | 部分（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 桌面应用 | 我们查看的页面中没有说明 | 否。目前产品没有桌面应用，只有浏览器和 Android。 |
| 页面上写明备份承诺 | 我们查看的页面中没有说明 | 否。目前没有作出备份或恢复承诺。 |
| 实验室数据分析 | 部分（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 离线时仍可继续采样工作 | 我们查看的页面中没有说明 | 是 |
| 由系统通过短信或 WhatsApp 发送报告 | 是（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 否。短信链接在手机上打开。系统本身不发送任何消息。 |
| 由供应商托管（云端） | 是（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。仅提供托管服务，不提供本地部署。 |
| 开源 | 我们查看的页面中没有说明 | 否 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
