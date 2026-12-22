---
sidebar_position: 1
slug: /deployment/overview
title: 托管与发布
description: "LabFlow 在哪里运行：应用文件由 Cloudflare Pages 提供，数据在托管的 Supabase 中，本文档在 GitHub Pages 上，并使用本地的 Pagefind 搜索索引。"
keywords:
  - LabFlow 托管
  - Cloudflare Pages
  - GitHub Pages 文档
  - Pagefind 搜索
  - 文档部署
image: /img/labflow-social-card.png
---

# 托管与发布

## LabFlow 在哪里运行 {/* #where-labflow-runs */}

LabFlow 是**托管产品**。没有可自行托管的发行版，没有安装程序，也没有本地部署选项。

| | |
|---|---|
| **应用** | 构建为静态文件，由 **Cloudflare Pages** 在 [labflow.aoneahsan.com](https://labflow.aoneahsan.com) 提供 |
| **数据** | 一个托管的 **Supabase Postgres** 项目 |
| **服务器端工作** | Supabase Edge Functions |
| **Android 应用** | 同一份网页构建装在原生外壳中，在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) 上架——请看 [Android 应用](../getting-started/android-app.md) |

Cloudflare 的作用仅限于提供文件；数据和登录都在 Supabase——请看[架构](../architecture/overview.md)。

## 本文档如何发布 {/* #how-this-documentation-is-published */}

本网站是一个**独立的公开仓库**，用 Docusaurus 构建，本地构建检查之后手动发布到 **GitHub Pages**。只推送到源分支并不会发布新的构建。应用自己的源代码是私有的；把文档分开，它才可以公开、被收录并接受更正。

因为仓库是公开的，**任何凭据都不应放在其中**。这里的每个配置值都是占位符，构建从不需要机密才能成功。

### 搜索 {/* #search */}

搜索使用 **Pagefind**，在构建后的步骤中为生成的静态 HTML 建立索引。它完全在浏览器中运行——没有爬虫，没有第三方服务，没有账户，搜索时也没有任何请求离开页面。只用 `yarn build` 就能生成可用的索引。

### 构建就是链接检查器 {/* #the-build-is-the-link-checker */}

网站配置为**遇到失效的内部链接就让构建失败**，所以这里的链接要么有效，要么网站就不会发布。目标已删除的页面是一个构建错误，而不是由读者发现的 404。
