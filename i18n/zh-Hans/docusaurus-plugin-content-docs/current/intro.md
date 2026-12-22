---
sidebar_position: 1
slug: /intro
title: LabFlow 简介
description: "LabFlow 是供临床实验室使用的实验室软件，附带公开目录以及患者门户和临床医生门户。本页说明它是什么，也说明它不是什么。"
keywords:
  - LabFlow
  - LIMS
  - 实验室信息管理系统
  - 多租户 LIMS
  - 临床实验室软件
  - 基于 Supabase Postgres 的 LIMS
  - 行级安全
  - 标本流转记录
image: /img/labflow-social-card.png
---

# LabFlow 简介

**LabFlow 是供临床实验室使用的多租户实验室信息管理系统，前面是一个公开的实验室目录：患者在这里寻找实验室，实验室在这里申请加入。** 两个部分合起来才是这个产品。两者交汇之处，以实验室使用的 LIMS 为准，目录从它那里读取数据。

它已在 **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)** 上线，由 LabFlow 团队开发。

:::info[本文档写的是已经做好的功能]
这里的每一页描述的都是应用今天已具备的行为。**尚未**开发的，以及已开发但还没有发布的，都写在[状态与限制](./roadmap.md)中。
:::

## 两个部分 {/* #the-two-halves */}

**公开的实验室目录**对任何人开放：介绍页面和法律页面、博客、比较页面、由路由注册表生成的 `/sitemap` 和 `/feed`，以及一个实验室名录，其中每个展示页显示的是该实验室对自己的声明，并经 LabFlow 团队的一位成员审阅。

**实验室系统**是登录后的实验室开展工作的地方：患者、带编码的检验目录、检验组合与参考范围、检验申请、标本及其流转记录、标本登记、标签、结果录入、结果复核与签发，以及运营工作台。围绕这条主干的有账务、库存与设备、质量控制、合规与审计、文件与工作流程、预约与上门采样、报表与数据分析，以及研究、人群健康和远程医疗的登记册。

## 谁在使用 {/* #who-uses-it */}

| 谁 | 在哪里 |
|---|---|
| **实验室员工**——所有者、经理、病理医师、高级检验技师、检验技师、质量负责人、采血员、前台接待员、账务员 | 实验室系统，导航栏按每个角色搭建 |
| **患者** | [患者门户](./user-guide/patient-portal.md) |
| **临床医生** | [临床医生门户](./user-guide/clinician-portal.md) |
| **LabFlow 团队** | [平台管理](./user-guide/platform-administration.md) |

## 在哪里使用 {/* #where-to-use-it */}

LabFlow 是网页应用，地址是 [labflow.aoneahsan.com](https://labflow.aoneahsan.com)，从手机到台式电脑都能自适应。同一应用的 [Android 版](./getting-started/android-app.md)已在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) 上架。**没有 iOS 应用**，没有浏览器扩展，也没有电子病历（EMR）插件。

**其他系统可以读取 LabFlow，而且只能读取。** 有配备访问密钥和 OpenAPI 文档的 API、供 AI 助手使用的 MCP 连接、webhook 和日历订阅。任何员工连接都看不到患者是谁。[开发者指南](./developers/index.md)列出了每种连接能触及什么。

**没有与分析仪、电子病历或医院系统的实时接口。** HL7 v2 和 FHIR R4 都是[以文件形式导出和导入](./user-guide/interoperability.md)的。

## 一段话说明技术栈 {/* #the-stack-in-one-paragraph */}

LabFlow 是用 Vite 构建的 React 19 + TypeScript 单页应用，路由用 TanStack Router，服务器状态用 TanStack Query，表单用 `react-hook-form` + Zod，无障碍基础组件来自 React Aria Components，样式用 Tailwind CSS v4，图表用 D3，用户看到的每一段文字都经过 i18next。它的后端是 **Supabase——一个托管的 Postgres 项目，开发和生产都用它**——安全依靠**行级安全，每张表默认拒绝访问**。一条查询不足以完成的服务器端工作在 Supabase Edge Functions 中运行。上传的文件以私有对象的形式存入 FilesHub，从不进入数据库。错误发送到 Sentry，并去掉查询字符串。**构建好的静态文件由 Cloudflare Pages 提供。** 那里不保存任何患者数据。

这些部分如何配合，请看[架构](./architecture/overview.md)。

## 登录 {/* #signing-in */}

**身份验证通过 Supabase 使用 Google 登录，LabFlow 自己不保存任何密码。** 您的实验室在您的用户记录上登记了一个 Google 账户，这个账户就是您的钥匙——这也意味着实验室可以随时收回，不必等我们这边的任何人。您的机构对 Google 账户要求的两步验证，在到达 LabFlow 之前就已经生效。

账户之后是实验室：一个账户可以属于多家实验室，您选择哪一家，就决定了您的角色和您能看到的一切。[入门](./getting-started/quick-start.md)会带您走一遍。

## 关于合规，如实说明 {/* #on-compliance-said-honestly */}

**LabFlow 在设计上考虑 HIPAA 要求。它并不“符合 HIPAA”，也没有任何软件能做到**——合规是一个机构及其流程的属性，不是产品的属性。LabFlow 提供的是技术层面：在数据库中强制执行的租户隔离、最小权限访问、只追加而不编辑的审计记录，以及从不携带患者数据的错误与分析数据。监管方面的工作——您的风险评估、您的协议、您的员工培训——仍由您负责。

LabFlow 没有 FDA 许可，没有 CAP 或 CLIA 认可，也没有 SOC 2 鉴证。

## 适合谁 {/* #who-it-is-for */}

适合希望把患者、检验申请、标本和检验结果放在同一个系统中，并且要有真正的标本流转记录和真正的签发关卡的独立临床实验室和参考实验室。如果您需要与分析仪或电子病历的实时接口，请先阅读[状态与限制](./roadmap.md)——LabFlow 没有这种接口。

## 本文档的结构 {/* #how-this-documentation-is-organised */}

- **[入门](./getting-started/quick-start.md)**——创建账户，创建或加入实验室，熟悉界面。
- **[用户指南](./user-guide/overview.md)**——产品中每个已发布的区域一页，包括患者门户、临床医生门户和平台管理。
- **[架构](./architecture/overview.md)**——数据库、租户与行级安全，以及保证记录完整性的规则。
- **[状态与限制](./roadmap.md)**——哪些尚未开发，哪些已开发但还没有发布。
- **[关于 LabFlow](./author.md)**——如何联系 LabFlow 团队。

**下一页：** [快速入门 →](./getting-started/quick-start.md)
