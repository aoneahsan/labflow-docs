---
slug: /getting-started/android-app
title: Android アプリ
description: Google Play の LabFlow アプリはウェブ版と同じ画面とデータを使い、端末のブラウザーで Google にログインし、署名付き更新に対応します。
keywords:
  - LabFlow Android アプリ
  - Android 検査室管理
image: /img/labflow-social-card.png
---

# Android アプリ

:::info[Google Play で公開中]
Android アプリは [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) で公開されています。[labflow.aoneahsan.com](https://labflow.aoneahsan.com) をブラウザーで開いても、使うのは同じアプリです。
:::

Android 版は、Capacitor のネイティブ基盤で動く**ウェブサイトと同じアプリ**です。画面、権限、データは共通で、機能を減らしたモバイル版はありません。パッケージ名は com.aoneahsan.labflow です。

**iOS アプリはありません。**

## ネイティブ基盤で追加される機能

| 機能 | 動作 |
|---|---|
| **端末のブラウザーを使う Google ログイン** | Google は埋め込みウェブビューでのログインを認めていません。アプリは端末のブラウザーを開き、labflow://auth/callback で戻ります。 |
| **配信による更新** | ストアの新しい版を公開せずに、ウェブ版の更新をアプリへ届けられます。各更新には署名があり、インストール前に検証します。更新前には確認を求め、知らないうちに更新しません。 |
| **Google Play のアプリ内更新** | ストアに新版があるとき、アプリから更新を案内できます。Google Play からインストールした版でのみ動作します。 |
| **アプリ内レビューの案内** | 表示はまれです。起動が少なくとも 5 回、初回起動から少なくとも 3 日経過した後に限り、120 日以内に 2 度は表示しません。 |

これらの機能はウェブサイトでは読み込まれません。

## 権限

[アプリの権限ページ](https://labflow.aoneahsan.com/app-permissions)では、各 Android 権限と拒否した場合の動作を説明しています。[Google Play の掲載情報](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)には、LabFlow が**広告を含む**ことと、現在のデータ セーフティ申告が示されています。必要な権限は使う機能やインストールした版によって異なり、起動時にすべてを要求することはありません。

## リンク

Play の署名フィンガープリントが公開されると、labflow.aoneahsan.com へのリンクは Google Play からインストールしたアプリで開きます。それまではブラウザーで開きます。labflow:// スキームはどちらの場合も使えます。

**関連ページ：**[はじめに](./quick-start.md) · [LabFlow の画面案内](./finding-your-way-around.md)
