---
slug: /getting-started/android-app
title: Androidアプリ
description: "Google PlayにあるLabFlowのAndroidアプリです。ウェブサイトと同じアプリで、システムのブラウザーによるGoogleログイン、署名付きのOTAアップデート、Playのアップデートを備えています。"
keywords:
  - LabFlow Android
  - LIMS Androidアプリ
  - Capacitor Android
  - OTAアップデート
image: /img/labflow-social-card.png
---

# Androidアプリ

:::info[Google Playで公開中]
Androidアプリは[Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)にあります。ブラウザーで開く[labflow.aoneahsan.com](https://labflow.aoneahsan.com)のLabFlowも、同じアプリケーションです。
:::

Androidアプリは**ウェブサイトと同じアプリケーション**を、ネイティブの外枠（Capacitor）に収めたものです。画面も役割もデータも同じで、機能を減らしたモバイル版ではありません。パッケージ名は`com.aoneahsan.labflow`です。

**iOSアプリは**、どのような形でも**ありません**。

## ネイティブの外枠が加えるもの {/* #what-the-native-shell-adds */}

| 機能 | 動作 |
|---|---|
| **システムのブラウザーによるGoogleログイン** | Googleは、アプリに埋め込んだウェブ画面でのログインを拒否します。そのためアプリは端末のブラウザーを開き、`labflow://auth/callback`でアプリに戻ります |
| **OTAアップデート** | 新しいウェブのビルドが、ストアの公開を待たずにアプリに届きます。すべてのアップデートに署名があり、インストールの前に検証されます。アプリは先に確認を求め、黙って更新することはありません |
| **Playのアプリ内アップデート** | ストアに新しいバージョンがあると、アプリが知らせます。Google Playから入れたビルドでだけ動きます |
| **アプリ内レビューのお願い** | ごくまれに表示します。5回以上起動し、最初の起動から3日以上たった後だけで、120日以内に2回表示することはありません |

どれもウェブサイトでは読み込まれません。

## 権限 {/* #permissions */}

[アプリの権限のページ](https://labflow.aoneahsan.com/app-permissions)で、Androidの権限を一つずつ取り上げ、断るとどうなるかを説明しています。[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)では、LabFlowに**広告が含まれる**ことを示し、現在のデータセーフティの情報を公開しています。必要な権限は、使う機能とインストールしたバージョンによって変わります。起動したときに、すべての権限を求めることはありません。

## リンク {/* #links */}

`labflow.aoneahsan.com`へのリンクは、Playの署名フィンガープリントが公開されると、Google Playから入れたビルドではアプリで開きます。それまではブラウザーで開きます。`labflow://`のスキームは、どちらの場合も使えます。

**関連ページ：** [クイックスタート](./quick-start.md) · [画面の見方](./finding-your-way-around.md)
