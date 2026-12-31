---
slug: /compare/starlims
title: "从 STARLIMS 迁移到 LabFlow"
description: "如何从 STARLIMS 迁移到 LabFlow：什么能带过来，什么不能，以及 STARLIMS 自己的页面在 2026年12月20日写明的价格和功能。"
keywords:
  - STARLIMS 替代方案
  - 从 STARLIMS 迁移
  - LabFlow 与 STARLIMS 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 STARLIMS 迁移到 LabFlow

LIMS 与实验室信息平台（LIMS、SDMS、LES、ELN、数据分析），面向研发、质量控制、公共卫生和临床诊断实验室。 **最近核对：2026年12月20日。** <a href="https://www.starlims.com" target="_blank" rel="noopener noreferrer nofollow">请自行查看 STARLIMS</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/starlims/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果您希望由同一家供应商提供 LIMS、SDMS、LES 和 ELN，而您的实验室既做研究也做诊断，请选择 STARLIMS。
- 如果您首先是临床实验室，希望患者和转诊临床医生使用同一份记录，并希望价格写在页面上，请选择 LabFlow。

## 迁移步骤 {/* #the-move-step-by-step */}

1. **先把您的数据从 STARLIMS 中取出来。** 在取消任何服务之前，请询问 STARLIMS 您的数据如何导出；这一点我们没有核实。请保存好这份副本：LabFlow 不会直接读取其中任何内容。
2. **[创建账户](../getting-started/quick-start.md)。** 使用 Google 登录，没有密码需要设置。
3. **[设置实验室](../getting-started/create-or-join-a-laboratory.md)。** 共五步，包括名称、检验科室和时区。
4. **[建立检验目录](../user-guide/test-catalogue.md)**，然后设置[检验组合和参考范围](../user-guide/panels-and-reference-ranges.md)。这些都要手工输入，没有批量导入。
5. **[邀请您的员工](../user-guide/users-and-access.md)**，并为每个人分配角色。
6. **[添加患者](../user-guide/patients.md)**，来一位添加一位。没有患者或过去结果的批量导入，所以此前的内容仍以您的旧系统为档案。
7. **[接收检验申请](../user-guide/orders.md)。** 能发送 HL7 v2 申请消息的系统，可以把消息以文件形式逐个交过来，每个文件成为一份检验申请草稿，具体见[互操作性](../user-guide/interoperability.md)。没有实时接口。
8. **[录入](../user-guide/result-entry.md)并[签发](../user-guide/result-review-and-release.md)一项结果**，用真实样本来做，然后再切换检验台；让两套系统并行运行，直到您信任它为止。

## 迁移一个检验科室，不要迁移整个平台 {/* #move-one-department-not-the-platform */}

STARLIMS 是在同一平台上作为多个产品销售的，实验室除 LIMS 之外，可能还在使用数据归档和实验记录本。后两者 LabFlow 都不能取代。请问清您的临床检验台实际打开的是哪些，因为质量人员所依赖的归档必须保留。

合理的试用是一个检验科室、一个月。把它注册为只有[单一检验科室](../getting-started/create-or-join-a-laboratory.md)的实验室，录入它报告最多的二十个检验项目，并用您已有存档的均值和标准差设置[质控品](../user-guide/quality-control.md)。LabFlow 要求这些数字来自至少二十个分析批。一个月结束时，您就会知道固定的工作流程是否适合您，而 STARLIMS 中的一切都没有动过。

## STARLIMS 的价格 {/* #starlimss-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。STARLIMS 的网站在当天拒绝了直接请求。它的首页和定价页面是通过一个抓取页面并返回文字的工具读取的，所以对您重要的内容，请在该网站上自行核对。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| STARLIMS | 仅接受询价 | 仅接受询价；页面上没有价格 | <a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 STARLIMS。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | STARLIMS | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 否（<a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 我们查看的页面中没有说明 | 是 |
| 患者可在线查看自己的结果 | 我们查看的页面中没有说明 | 是。适用于使用 LabFlow 的实验室出具的结果。 |
| 由本人决定谁可以查看记录 | 我们查看的页面中没有说明 | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| 内置质量控制（QC） | 我们查看的页面中没有说明 | 是 |
| HL7 或 FHIR 接口 | 我们查看的页面中没有说明 | 部分支持。以文件形式导入和导出。没有实时接口。 |
| 一个账户管理多个院区或分支 | 我们查看的页面中没有说明 | 是 |
| Android 应用 | 我们查看的页面中没有说明 | 是 |
| 可在浏览器中使用 | 我们查看的页面中没有说明 | 是 |
| 桌面应用 | 我们查看的页面中没有说明 | 否。目前产品没有桌面应用，只有浏览器和 Android。 |
| 页面上写明备份承诺 | 我们查看的页面中没有说明 | 否。目前没有作出备份或恢复承诺。 |
| 实验室数据分析 | 是（<a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 离线时仍可继续采样工作 | 我们查看的页面中没有说明 | 是 |
| 由系统通过短信或 WhatsApp 发送报告 | 我们查看的页面中没有说明 | 否。短信链接在手机上打开。系统本身不发送任何消息。 |
| 由供应商托管（云端） | 部分（<a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。仅提供托管服务，不提供本地部署。 |
| 开源 | 我们查看的页面中没有说明 | 否 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
