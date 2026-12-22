---
sidebar_position: 99
slug: /author
sidebar_label: "关于 LabFlow"
title: "关于 LabFlow，以及如何联系团队"
description: "谁在做 LabFlow，如何联系团队：联系方式、对文档的更正、支持本项目、引用 LabFlow，以及它所依托的开源作品。"
keywords:
  - LabFlow
  - LabFlow 团队
  - 联系 LabFlow
  - 引用 LabFlow
  - LIMS
image: /img/labflow-social-card.png
---

# 关于 LabFlow

LabFlow 是供临床实验室使用的多租户实验室信息管理系统，由 **LabFlow 团队**设计、开发和维护。

## 联系 LabFlow 团队 {/* #contact-the-labflow-team */}

| 渠道 | |
|---|---|
| **电子邮件** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **文档更正** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs)——提交问题和修改建议 |
| **支持本项目** | [支持 LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

如果您想在自己的实验室使用 LabFlow，发邮件是最快的渠道。

## LabFlow 用什么做成 {/* #what-labflow-is-built-with */}

前端是 React 19 和 TypeScript，后面是一个托管的 Supabase Postgres 项目，真正的访问界线是行级安全，而不是在一个敞开的数据库上加一层应用检查。数据结构用 TypeScript 声明，迁移由此生成。

塑造它的设计原则写在[架构页面](./architecture/overview.md)上：每个值只有一个写入者，记录只能追加，结果带有版本，屏幕上没有任何一个数字不是由数据库计算的。

## 许可 {/* #licensing */}

**LabFlow 应用的代码仓库是私有的**。这个**文档仓库是公开的**，因此文档可以被搜索引擎收录、阅读和更正，而不会暴露应用的源代码。

## 支持本项目 {/* #supporting-the-project */}

1. **资金支持**——[支持 LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow)。
2. **提交更正。** 如果这里某个页面的描述与产品不符，那就是文档的缺陷，值得发一封邮件或提交一个问题。准确正是这个网站的意义所在。

## 引用 LabFlow {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## 致谢 {/* #acknowledgements */}

- **React**、**TanStack**（Query、Router）和 **React Aria Components**——运行时、路由与数据层，以及无障碍基础组件。
- **Supabase** 和 **PostgreSQL**——数据库，以及让多租户可以证明、而不只是承诺的行级安全。
- **D3**——产品中的每一张图表。
- **LOINC**——没有带编码的目录，检验项目名称就只是一个词。
- **Docusaurus**——您正在阅读的这个网站。

这里的每个页面都列在[网站地图](/sitemap)中，每篇文章都列在[博客](/blog)中，最新的在[订阅源](/feed)中。如果实验室想要一份以自己品牌呈现的版本，请阅读[白标许可会交付什么](./white-label/what-is-delivered.md)和[如何设置](./white-label/setup.md)。
