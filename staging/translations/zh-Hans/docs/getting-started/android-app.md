---
slug: /getting-started/android-app
title: Android 应用
description: Google Play 上的 LabFlow Android 应用与网页版使用同一套界面和数据，通过手机浏览器登录 Google，并支持签名更新。
keywords:
  - LabFlow Android 应用
  - Android 实验室管理
image: /img/labflow-social-card.png
---

# Android 应用

:::info[已上架 Google Play]
Android 应用已在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) 上架。在浏览器中访问 [labflow.aoneahsan.com](https://labflow.aoneahsan.com)，使用的是同一个应用。
:::

Android 版是**网站上的同一个应用**，由 Capacitor 封装在原生外壳中。页面、角色和数据完全相同，并没有功能缩减的手机版。本应用的包名是 com.aoneahsan.labflow。

**没有 iOS 应用。**

## 原生外壳增加的功能

| 功能 | 作用 |
|---|---|
| **通过系统浏览器登录 Google** | Google 不允许在内嵌网页视图中登录。因此，应用会打开手机浏览器，并通过 labflow://auth/callback 返回。 |
| **远程更新** | 新的网页版可以更新到应用，而无需每次都发布商店版本。每个更新均已签名，安装前会验证签名。应用会征求你的同意，不会悄悄更新。 |
| **Google Play 应用内更新** | 商店有新版本时，应用可以提示更新。此功能只适用于从 Google Play 安装的版本。 |
| **应用内评价提示** | 提示很少出现：至少打开五次、首次打开至少三天后才会显示，而且 120 天内不会显示两次。 |

这些功能不会在网页版中加载。

## 权限

[应用权限页面](https://labflow.aoneahsan.com/app-permissions)逐项说明 Android 权限，以及拒绝权限后的影响。[Google Play 商店页面](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)标明 LabFlow **包含广告**，并展示当前的数据安全声明。所需权限取决于使用的功能和安装的版本；应用启动时不会一次请求全部权限。

## 链接

发布 Play 签名指纹后，指向 labflow.aoneahsan.com 的链接会在从 Google Play 安装的应用中打开。在此之前，链接会在浏览器中打开。labflow:// 链接方案在两种情况下都可使用。

**相关内容：**[快速开始](./quick-start.md) · [了解 LabFlow 的导航](./finding-your-way-around.md)
