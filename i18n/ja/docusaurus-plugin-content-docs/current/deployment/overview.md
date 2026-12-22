---
sidebar_position: 1
slug: /deployment/overview
title: ホスティングと公開
description: "LabFlowが動く場所です。アプリのファイルはCloudflare Pages、データはホスティングされたSupabase、このドキュメントはGitHub Pagesで、検索にはPagefindを使います。"
keywords:
  - LabFlow ホスティング
  - Cloudflare Pages
  - GitHub Pagesのドキュメント
  - Pagefindの検索
  - ドキュメントの公開
image: /img/labflow-social-card.png
---

# ホスティングと公開

## LabFlowが動く場所 {/* #where-labflow-runs */}

LabFlowは**ホスティング型の製品**です。自分で設置するための配布版も、インストーラーも、自社サーバーに置く選択肢もありません。

| | |
|---|---|
| **アプリケーション** | 静的ファイルにビルドし、**Cloudflare Pages**が[labflow.aoneahsan.com](https://labflow.aoneahsan.com)で配信します |
| **データ** | ホスティングされた一つの**Supabase Postgres**プロジェクト |
| **サーバー側の処理** | Supabase Edge Functions |
| **Androidアプリ** | 同じウェブのビルドをネイティブの枠に入れたもので、[Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)にあります。[Androidアプリ](../getting-started/android-app.md)をご覧ください |

Cloudflareの役割は、ファイルの配信だけです。データとログインはSupabaseが担います。[アーキテクチャ](../architecture/overview.md)をご覧ください。

## このドキュメントの公開方法 {/* #how-this-documentation-is-published */}

このサイトは**独立した公開リポジトリ**です。Docusaurusでビルドし、手元のビルドを確かめた後、手作業で**GitHub Pages**に公開します。ソースのブランチに送るだけでは、新しいビルドは公開されません。アプリケーション自体のソースは非公開です。ドキュメントを分けているから、公開し、検索でき、直せるようになっています。

リポジトリが公開なので、**どんな認証情報もここに置いてはいけません**。ここにある設定値はすべて仮の値で、ビルドの成功に秘密の値が必要になることはありません。

### 検索 {/* #search */}

検索は**Pagefind**で、ビルドの後に、できあがった静的なHTMLから索引を作ります。すべてブラウザーの中で動きます。クローラーも、外部のサービスも、アカウントもなく、検索しても外部へ要求が送られることはありません。`yarn build`だけで、動く索引ができます。

### ビルドがリンクを確かめる {/* #the-build-is-the-link-checker */}

このサイトは、**内部リンクが切れているとビルドが失敗する**ように設定しています。だから、ここのリンクは正しくつながるか、サイトが公開されないかのどちらかです。リンク先のページが削除されたときは、読む人が見つける404ではなく、ビルドエラーになります。
