---
sidebar_position: 1
slug: /user-guide/overview
title: 用户指南概览
description: "LabFlow 的每个区域各一页：从患者到已签发的结果、实验室的日常运行、患者门户和临床医生门户、数据分析、数据交换与平台管理。"
keywords:
  - LabFlow 用户指南
  - LIMS 工作流程
  - LabFlow 界面
  - 实验室工作流程软件
image: /img/labflow-social-card.png
---

# 用户指南概览

LabFlow 每个已发布的区域各有一页。每一页都写明它涵盖的地址，所以这里不会描述并不存在的界面。尚未开发的内容在[状态与限制](../roadmap.md)中。

## 临床主干 {/* #the-clinical-spine */}

一份标本可以被申请、采集、登记、贴标签、上检验台、录入、复核、签发和更正。下面的页面沿着这条路径展开。

| 页面 | 涵盖 |
|---|---|
| [患者](./patients.md) | `/patients`、患者记录、编辑、病历号发放、合并重复记录 |
| [检验目录](./test-catalogue.md) | `/tests`，以及添加、查看和编辑检验项目 |
| [检验组合与参考范围](./panels-and-reference-ranges.md) | `/tests/panels`、`/reference-ranges`、`/results/personalized-ranges` |
| [检验申请](./orders.md) | `/orders` 和 `/tests/orders`、优先级、申请状态、导入 HL7 检验申请 |
| [标本与标本流转记录](./specimens.md) | `/samples`、标本记录、`/samples/register`、`/samples/collections` |
| [标本登记与检验台](./accessioning.md) | `/samples/scan` 和接收一批送达的标本 |
| [标签与条形码](./labels.md) | `/labels` 和 `/tools/barcode-generator` |
| [结果录入](./result-entry.md) | `/results/entry`、`/results`、结果记录 |
| [结果复核与签发](./result-review-and-release.md) | `/results/review`、`/results/validation-rules`、升级上报、更正 |
| [工作台](./dashboard.md) | `/dashboard` |

## 实验室的日常运行 {/* #running-the-laboratory */}

| 页面 | 涵盖 |
|---|---|
| [用户与访问权限](./users-and-access.md) | `/users`、角色、签发权限、撤回和恢复访问权限 |
| [您的个人资料与身份核验](./profile-and-identity.md) | `/profile`、`/profile/verification` |
| [设置](./settings.md) | `/settings` 及其各个部分 |
| [表单](./forms.md) | `/forms`、`/forms/builder`、提交内容 |
| [实用工具](./tools.md) | `/tools/calculators`、`/tools/document-scanner` |
| [账务、付款与理赔](./billing.md) | `/billing`、`/billing/payments`、`/billing/claims`、`/billing/reports` |
| [库存与设备](./inventory-and-equipment.md) | `/inventory`、`/equipment` |
| [质量控制](./quality-control.md) | `/quality-control`、`/quality-control/materials`、四个 `/quality/*` 工具 |
| [合规、审计记录与签名](./compliance-and-audit.md) | `/compliance/*`、`/audit-trail`、`/signatures` |
| [文件、操作规程库与工作流程](./documents-and-workflow.md) | `/files`、`/knowledgebase`、`/workflow` |
| [面向员工的 AI 帮助](./ai-help.md) | “帮助”菜单、`/knowledgebase` |
| [预约与日历](./appointments-and-calendar.md) | `/appointments`、`/calendar` |
| [上门采样](./home-collection.md) | `/home-collection` 及其路线和手机采样记录 |
| [外勤采样记录](./field-captures.md) | `/samples/field-captures` |
| [展示实验室与“我的实验室”](./listing-and-my-lab.md) | `/apply-lab-owner`、`/my-lab/*`、临床医生与实验室之间的请求 |

## 分析与交换 {/* #analysis-and-exchange */}

| 页面 | 涵盖 |
|---|---|
| [报表与数据分析](./analytics.md) | `/reports`、`/analytics/*` |
| [研究、人群健康与远程医疗](./research-population-telemedicine.md) | `/research/*`、`/population/*`、`/telemedicine/*` |
| [互操作性](./interoperability.md) | HL7 v2 和 FHIR R4 文件、`/emr/connections`、`/integration/*` |
| [邮件通知](./email-notifications.md) | 哪些内容会发邮件、发给谁，以及邮件中绝不包含什么 |

## 门户与平台 {/* #portals-and-the-platform */}

| 页面 | 涵盖 |
|---|---|
| [患者门户](./patient-portal.md) | `/portal/*`、单份报告链接、反馈 |
| [临床医生门户](./clinician-portal.md) | `/clinician/*` |
| [推荐计划](./referral-programme.md) | `/profile/referrals` |
| [平台管理](./platform-administration.md) | `/admin/*`、`/maintenance` |

## 处处适用的两条规则 {/* #two-rules-that-apply-everywhere */}

**每个值只有一个写入者。** 这个系统中缓存的任何内容，都只由一条路径写入，没有任何客户端角色能直接写。标本的状态由它的流转记录推算得出；检验结果的状态只通过一个转换函数改变。两条路径写同一个字段，实验室系统就会开始自相矛盾。

**什么都不删除。** 已撤回的成员身份、被拒收的标本、已停用的检验项目、被取代的结果和已合并的患者记录，全都仍然存在。记录一旦消失，实验室就无法解释发生过什么。

刚接触这个领域？请从 [LIMS 是什么](/blog/what-is-a-lims)开始。所有页面也都在[网站地图](/sitemap)上，可以在那里搜索。
