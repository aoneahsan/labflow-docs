---
slug: /compare/commonhealth
title: "从 CommonHealth 迁移到 LabFlow"
description: "从 CommonHealth 迁移到 LabFlow：什么能带过来，什么不能，以及 CommonHealth 自己的页面在 2026年12月20日给出的价格和功能。"
keywords:
  - CommonHealth 替代方案
  - 从 CommonHealth 迁移
  - LabFlow 与 CommonHealth 对比
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 从 CommonHealth 迁移到 LabFlow

The Commons Project 的公益应用，从多家机构收集个人的健康数据，只存储在设备上，并与个人信任的服务共享。 **最近核对：2026年12月20日。** <a href="https://www.commonhealth.org" target="_blank" rel="noopener noreferrer nofollow">请自行查看 CommonHealth</a>：如果某个页面的内容比本页更新，以那个页面为准。

逐项并列的对比，连同 LabFlow 自身的限制，在 [LabFlow 网站](https://labflow.aoneahsan.com/compare/commonhealth/)上。本页讲的是如何完成迁移。

## 迁移之前 {/* #before-you-move */}

- 如果您希望数据只保存在自己的手机上、从不进入云端，而且为您诊疗的机构已经提供它可以导入的连接，请选择 CommonHealth。
- 如果得出结果的正是您使用的实验室，请选择 LabFlow，因为记录在那里只写一次，不需要导入就能送到您手中，手机丢失后也仍然存在。

## 迁移步骤 {/* #the-move-step-by-step */}

没有办法把记录带过来。LabFlow 不从 CommonHealth 导入任何内容，也不从任何其他系统导入。

1. **保存好 CommonHealth 中的内容。** 凡是它允许下载的，都下载下来，存放在您自己的地方。我们查看的页面没有说明您离开之后这些内容还能保留多久。
2. **找一家使用 LabFlow 的实验室。** [实验室目录](https://labflow.aoneahsan.com/laboratories/)列出了已发布展示页的实验室。LabFlow 的门户只有使用 LabFlow 的实验室出具的结果。
3. **[打开患者门户](../user-guide/patient-portal.md)**，前提是实验室已把您的账户与您的记录关联，并签发了内容。
4. **[共享报告，以及停止共享](../user-guide/patient-portal.md#sharing-and-stopping-it)**，由您决定何时进行。一个链接会打开一份完整的报告。另一家实验室凭[您的 LabFlow ID](../user-guide/patient-portal.md#your-labflow-id) 提出申请，由您按类别答复。

## 您的数据留在那部手机上 {/* #your-data-stays-on-that-phone */}

CommonHealth 把收集到的内容保存在您的设备上。删除应用可能会删除唯一的一份，所以不要为了给 LabFlow 腾地方而卸载它。这里没有什么需要替换：LabFlow 读不到您手机上的内容，也不提供可供 CommonHealth 收集数据的连接。

改变的是新结果存放的地方。使用 LabFlow 的实验室把结果保存在托管账户中，您可以在手机或电脑上[登录](../getting-started/quick-start.md)打开。如果您当初选择 CommonHealth 是因为不希望自己的健康数据放在某家公司的服务器上，请在同意之前阅读 [LabFlow 如何隔离各实验室和患者](../architecture/tenancy-and-rls.md)，如果不能让您满意，就拒绝。实验室可以给您纸质报告。

## CommonHealth 的价格 {/* #commonhealths-prices */}

按其自己的页面在 2026年12月20日所写，未作货币换算。LabFlow 的价格在[定价页面](https://labflow.aoneahsan.com/pricing/)上。

| 套餐 | 价格 | 页面上的说明 | 来源 |
|---|---|---|---|
| CommonHealth | 未标明价格 | 页面上没有写明价格 | <a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">来源</a> |


## 各自声明的功能 {/* #what-each-one-says-it-does */}

“我们查看的页面中没有说明”并不等于没有。请询问 CommonHealth。LabFlow 一列只列出已经发布的功能。

| 我们核查的功能 | CommonHealth | LabFlow |
|---|---|---|
| 公开页面上标明价格 | 否（<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是 |
| 有免费套餐，或对个人免费 | 我们查看的页面中没有说明 | 是 |
| 由本人决定谁可以查看记录 | 是（<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 是。通过链接共享一份内容固定的报告，向亲属或照护者开放整份记录，或向实验室开放选定的类别。每一项都可以由本人停止。 |
| 只共享其中一部分（一项检验、一份报告） | 我们查看的页面中没有说明 | 是。本人为另一家实验室选择检验类别，例如只选血液学，以后可以更改。该实验室只能阅读已发出的报告，不能更改任何内容。 |
| 实验室凭个人 ID 申请访问，由本人同意 | 我们查看的页面中没有说明 | 是。本人出示 LabFlow ID，实验室凭它提出申请，本人同意之前不会开放任何内容。 |
| 之后可以撤回访问权限 | 我们查看的页面中没有说明 | 是 |
| 多家实验室或诊所的记录集中在一处 | 是（<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">来源</a>） | 部分支持。包含本人去过的每一家 LabFlow 实验室。不会从 LabFlow 以外导入任何记录。 |
| 页面写明记录保存多年 | 我们查看的页面中没有说明 | 部分。免费套餐保留 12 个月，之后变为只读。付费套餐不设上限。不承诺具体年数。 |
| Android 应用 | 我们查看的页面中没有说明 | 是 |
| 可在浏览器中使用 | 我们查看的页面中没有说明 | 是 |


## LabFlow 没有什么 {/* #what-labflow-does-not-have */}

LabFlow 没有桌面应用，不承诺保存期限，也不作备份承诺。目前没有实验室在生产环境中运行它。完整清单在[状态与限制](../roadmap.md)中。
