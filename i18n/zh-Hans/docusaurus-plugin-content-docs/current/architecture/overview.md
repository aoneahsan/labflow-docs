---
sidebar_position: 1
slug: /architecture/overview
title: 架构概览
description: "LabFlow 如何构成：一个 React 应用，背后是一个带行级安全的 Supabase Postgres 项目，外加 Edge Functions、私有文件存储和 Cloudflare Pages。"
keywords:
  - LabFlow 架构
  - Supabase Postgres
  - 行级安全
  - Edge Functions
  - 患者健康信息日志
  - React TypeScript LIMS
image: /img/labflow-social-card.png
---

# 架构概览

LabFlow 是一个单页网页应用，背后是一个托管的 Postgres 数据库。整体就是这样。

## 组成部分 {/* #the-pieces */}

| 层 | 内容 |
|---|---|
| **应用** | React 19 + TypeScript，用 Vite 构建。路由用 TanStack Router，服务器状态用 TanStack Query，表单用 `react-hook-form` + Zod，基础组件来自 React Aria Components，样式用 Tailwind CSS v4，图表用 D3 |
| **数据库** | **Supabase——一个托管的 Postgres 项目**，开发和生产都用它 |
| **授权** | **行级安全，每张表默认拒绝访问** |
| **服务器端工作** | Supabase Edge Functions；如果工作本身就是查询，则用 SQL 函数 |
| **文件上传** | FilesHub，始终作为**私有**对象。文件从不进入数据库 |
| **静态托管** | **构建好的文件由 Cloudflare Pages 提供**，那里不运行任何其他东西 |
| **错误** | Sentry |
| **分析** | Google Analytics 4、Amplitude 和 Microsoft Clarity |
| **本地存储** | `strata-storage`，浏览器存储之上唯一的一层封装 |
| **文字** | 用户看到的每一段文字都经过 i18next |

## 一个数据库，开发就是生产 {/* #one-database-and-dev-is-prod */}

只有**一个 Supabase 项目**。它同时用于开发和生产，这是有意的约束，不是疏忽：这里没有任何东西能拿一份行为与真实环境不同的副本来测试，也没有任何人可以使用破坏性的数据库命令。

### 数据结构就是 TypeScript {/* #the-schema-is-typescript */}

表、列、索引、枚举和行级安全策略都**用 TypeScript 声明**，迁移由这些声明生成，并由 Supabase CLI 应用。一个事实来源，一个执行者，一份历史。

迁移只向前、只增加，并且幂等。任何破坏性的更改，都是另外作出的明确决定。

## 服务器端工作在哪里进行 {/* #where-server-side-work-happens */}

有两处，这样划分是有意的：

- **SQL 函数**，用于工作*本身就是*查询的情况——工作台的数字、成员列表、推算得出的申请状态。每一个都以调用者的身份运行，按租户筛选，并有上限。
- **Edge Functions**，用于一连串不能只做一半的步骤：创建实验室、邀请或撤回成员、上传身份证件或认可证书、附加扫描的文件、记录安全提醒。

服务器函数从不交给浏览器它原本没有的权限。如果某个函数以提升的权限运行，操作人取自已验证的会话，而不取自请求。

## 患者数据不会越过边界 {/* #patient-data-does-not-leave-the-boundary */}

**不进入网址、分析属性、日志行或错误数据。**

| 渠道 | 靠什么拦住 |
|---|---|
| **日志** | 只有一个日志工具，在其他任何地方直接使用 `console` 都是构建错误。它**会去除看上去像标识符的值，不论键名是什么**——只按键名匹配会漏掉 `notes`、`comment`、`details`、`raw`——在生产环境中，它拒绝无法担保的对象 |
| **Sentry** | 事件和面包屑中的查询字符串都会去掉。只从事件中去掉是不够的：每次导航和每次请求都会记录面包屑 |
| **Google Analytics** | 只在公开页面上运行，从访客第一次滚动、点按或按键时开始，收到的页面地址**不含搜索词** |
| **Amplitude** | 收到的是**路由模式**，从不是实际访问的地址 |
| **网址** | 其中从不出现姓名、邮箱或员工编号。指向某个人用可以打印的参考号，指向标本用标本编号 |

唯一有意保留的例外是患者搜索：它把输入的查询写入 `?q=`，让搜索可以分享和重新打开。浏览器历史没有清除，这是那项决定所接受的残余代价，写明在此，而不是隐藏起来。来源标头只写明网站，不含其后的地址。

## 每个服务提供方都是可选的 {/* #every-provider-is-optional */}

Sentry、Amplitude、Clarity、Google Analytics 和推送，都**各自以自己的密钥为开关**。缺少密钥就完全跳过该提供方——没有其中任何一个，应用也能运行，任何构建都不需要机密才能成功。

## 接下来读 {/* #read-next */}

- [租户与行级安全](./tenancy-and-rls.md)——两家实验室如何共用一个数据库。
- [记录与流转轨迹](./records-and-trails.md)——每个值只有一个写入者、只能追加的历史，以及带版本的结果。

如何让一家实验室读不到另一家的数据行，是[租户与行级安全](./tenancy-and-rls.md)的主题。各部分由哪里提供，在[托管与发布](../deployment/overview.md)中；有哪些变更，在[更新日志](../changelog.md)中。
