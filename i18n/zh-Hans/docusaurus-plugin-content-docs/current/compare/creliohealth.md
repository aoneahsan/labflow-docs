---
slug: /compare/creliohealth
title: "从 CrelioHealth 迁移到 LabFlow"
description: "从 CrelioHealth 迁移到 LabFlow：什么能带过来，什么不能，以及 CrelioHealth 自己的页面在 2026年12月20日给出的价格和功能。"
keywords:
  - CrelioHealth 替代方案
  - 从 CrelioHealth 迁移
  - LabFlow 与 CrelioHealth 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 CrelioHealth 迁移到 LabFlow

面向诊断实验室的云端 LIS，在美国和加拿大按套餐分级定价，在印度另行定价，由对方协助实施的套餐另收实施费。 **最近核对：2026年12月20日。** <a href="https://creliohealth.com" target="_blank" rel="noopener noreferrer nofollow">请自行查看 CrelioHealth</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/creliohealth/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果您需要对方协助实施、客户经理，以及由系统通过短信或 WhatsApp 发送报告，而且分级价格适合您的检验量，请选择 CrelioHealth。
- 如果您是小型或新开的实验室，希望每个套餐（包括免费套餐）都有质量控制和患者门户，不收实施费，而且整个实验室一个价格、不按用户数分级，请选择 LabFlow。

按 CrelioHealth 自己的页面所述，您将失去：

- 由系统通过短信或 WhatsApp 发送报告。在 LabFlow 中：短信链接在手机上打开。系统本身不发送任何消息。

## 迁移步骤 {/* #the-move-step-by-step */}

1. **先把您的数据从 CrelioHealth 中取出来。** 在取消任何服务之前，请询问 CrelioHealth 您的数据如何导出；这一点我们没有核实。请保存好这份副本：LabFlow 不会直接读取其中任何内容。
2. **[创建账户](../getting-started/quick-start.md)。** 使用 Google 登录，没有密码需要设置。
3. **[设置实验室](../getting-started/create-or-join-a-laboratory.md)。** 共五步，包括名称、检验科室和时区。
4. **[建立检验目录](../user-guide/test-catalogue.md)**，然后设置[检验组合和参考范围](../user-guide/panels-and-reference-ranges.md)。这些都要手工输入，没有批量导入。
5. **[邀请您的员工](../user-guide/users-and-access.md)**，并为每个人分配角色。
6. **[添加患者](../user-guide/patients.md)**，来一位添加一位。没有患者或过去结果的批量导入，所以此前的内容仍以您的旧系统为档案。
7. **[接收检验申请](../user-guide/orders.md)。** 能发送 HL7 v2 申请消息的系统，可以把消息以文件形式逐个交过来，每个文件成为一份检验申请草稿，具体见[互操作性](../user-guide/interoperability.md)。没有实时接口。
8. **[录入](../user-guide/result-entry.md)并[签发](../user-guide/result-review-and-release.md)一项结果**，用真实样本来做，然后再切换检验台；让两套系统并行运行，直到您信任它为止。

## 按年度合同安排时间 {/* #timing-it-around-a-yearly-contract */}

CrelioHealth 的各档套餐按年报价，按月付款贵 15%，美国 Smart 以上的各档另收实施费。所以首先要查清的日期是续订日。实验室如果提前两三个月用[免费套餐](https://labflow.aoneahsan.com/pricing/)开始使用 LabFlow，就可以在旧订阅仍支撑检验台的同时，录入检验目录并处理几份真实样本。

需要改变的习惯是报告的发送方式。CrelioHealth 的页面写明报告通过短信或 WhatsApp 发出。在 LabFlow 中，已签发的报告在[患者门户](../user-guide/patient-portal.md)中等候查看，所以请列出目前哪些患者没有邮箱地址，并决定前台如何为他们办理。LabFlow 会发送[邮件通知](../user-guide/email-notifications.md)，其中从不包含结果。

## CrelioHealth 的价格 {/* #creliohealths-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| Smart | 每月 $600 | 按年收费，每年 $7,200；自助开通；仅限美国和加拿大 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Optimized | 每月 $1,400 | 按年收费，每年 $16,800；实施费 $7,500；仅限美国和加拿大 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Pro | 每月 $2,750 | 按年收费，每年 $33,000；实施费 $12,000；仅限美国和加拿大 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Power | 每月 $4,900 | 按年收费，每年 $58,800；实施费 $18,000；仅限美国和加拿大 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Enterprise | 仅接受询价 | 仅接受询价（Custom Pricing） | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| 按月收费 | 未标明价格 | 可按月付费，加价 15% | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Standard（印度） | 每月 ₹8,000 | 另加 18% GST；年度合同；实施费 ₹10,000；仅限印度 | <a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Advanced（印度） | 每月 ₹15,000 | 另加 18% GST；年度合同；实施费 ₹20,000；仅限印度 | <a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Premium（印度） | 每月 ₹25,000 | 另加 18% GST；年度合同；实施费 ₹50,000；仅限印度 | <a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Pure POL（专用许可） | 每月 $300 | 实施费 $2,500；1 家实验室、1 位医疗服务提供者；适合检验量小的诊所实验室 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |
| Lab Collector's Friend（专用许可） | 每月 $100 | 实施费 $500；1 位用户，每增加一位用户每月 $15 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 CrelioHealth。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | CrelioHealth | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 是（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 我们查看的页面中没有说明 | 是 |
| 患者可在线查看自己的结果 | 部分（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。适用于使用 LabFlow 的实验室出具的结果。 |
| 由本人决定谁可以查看记录 | 我们查看的页面中没有说明 | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| 内置质量控制（QC） | 部分（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| HL7 或 FHIR 接口 | 是（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 部分支持。以文件形式导入和导出。没有实时接口。 |
| 一个账户管理多个院区或分支 | 部分（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| Android 应用 | 我们查看的页面中没有说明 | 是 |
| 可在浏览器中使用 | 是（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 桌面应用 | 我们查看的页面中没有说明 | 否。目前产品没有桌面应用，只有浏览器和 Android。 |
| 页面上写明备份承诺 | 我们查看的页面中没有说明 | 否。目前没有作出备份或恢复承诺。 |
| 实验室数据分析 | 部分（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 离线时仍可继续采样工作 | 我们查看的页面中没有说明 | 是 |
| 由系统通过短信或 WhatsApp 发送报告 | 是（<a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 否。短信链接在手机上打开。系统本身不发送任何消息。 |
| 由供应商托管（云端） | 是（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。仅提供托管服务，不提供本地部署。 |
| 开源 | 我们查看的页面中没有说明 | 否 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
