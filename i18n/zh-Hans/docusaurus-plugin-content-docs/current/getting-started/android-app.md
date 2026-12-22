---
slug: /getting-started/android-app
title: Android 应用
description: "Google Play 上的 LabFlow Android 应用：与网站是同一个应用，通过系统浏览器使用 Google 登录，支持已签名的空中更新和 Play 更新。"
keywords:
  - LabFlow Android
  - LIMS Android 应用
  - Capacitor Android
  - 空中更新
image: /img/labflow-social-card.png
---

# Android 应用

:::info[已在 Google Play 上架]
Android 应用已在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) 上架。在浏览器中打开的 [labflow.aoneahsan.com](https://labflow.aoneahsan.com) 是同一个应用。
:::

Android 应用**与网站是同一个应用**，只是装在原生外壳（Capacitor）里。界面、角色和数据完全相同，没有精简的手机版。包名是 `com.aoneahsan.labflow`。

**没有任何形式的 iOS 应用。**

## 原生外壳增加了什么 {/* #what-the-native-shell-adds */}

| 功能 | 作用 |
|---|---|
| **通过系统浏览器使用 Google 登录** | Google 拒绝在内嵌网页视图中登录，所以应用会打开手机的浏览器，再通过 `labflow://auth/callback` 回到应用 |
| **空中更新** | 新的网页构建不经应用商店发布就能到达应用。每个更新都经过签名，安装前会核对签名。应用在安装前会询问，从不悄悄更新 |
| **Play 应用内更新** | 商店有更新的版本时，应用会提示。只有从 Google Play 安装的版本才能使用 |
| **应用内评价提示** | 极少询问：至少启动五次之后、距首次启动至少三天之后才会出现，并且 120 天内绝不出现两次 |

这些在网站上都不会加载。

## 权限 {/* #permissions */}

[应用权限页面](https://labflow.aoneahsan.com/app-permissions)说明了每项 Android 权限，以及您拒绝时会怎样。[Google Play 页面](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)将 LabFlow 标注为**包含广告**，并给出当前的数据安全声明。需要哪些权限，取决于您使用的功能和安装的版本；应用打开时不会索取全部权限。

## 链接 {/* #links */}

Play 签名指纹公布之后，在从 Google Play 安装的版本上，指向 `labflow.aoneahsan.com` 的链接会在应用中打开；在那之前，链接在浏览器中打开。`labflow://` 协议在两种情况下都有效。

**相关内容：** [快速入门](./quick-start.md) · [熟悉界面](./finding-your-way-around.md)
