---
sidebar_position: 99
slug: /author
sidebar_label: "LabFlowについて"
title: "LabFlowと、チームへの連絡方法"
description: "LabFlowを作っている人たちと連絡方法です。問い合わせ、このドキュメントの訂正、プロジェクトの支援、LabFlowの引用、土台となるオープンソースを紹介します。"
keywords:
  - LabFlow
  - LabFlowチーム
  - LabFlowへの問い合わせ
  - LabFlowの引用
  - LIMS
image: /img/labflow-social-card.png
---

# LabFlowについて

LabFlowは、臨床検査室のための、複数の検査室で使える検査室情報管理システムです。設計、開発、保守は**LabFlowチーム**が行っています。

## LabFlowチームに連絡する {/* #contact-the-labflow-team */}

| 方法 | |
|---|---|
| **メール** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **ドキュメントの訂正** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs) — 問題の報告と修正の提案 |
| **プロジェクトの支援** | [LabFlowを支援する](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

検査室でLabFlowを使いたい場合は、メールがいちばん早い方法です。

## LabFlowを作っている技術 {/* #what-labflow-is-built-with */}

表側はReact 19とTypeScript、その背後にホスティングされた一つのSupabase Postgresプロジェクトがあります。実際のアクセスの境界は行レベルセキュリティで、開いたデータベースの上にアプリケーションの確認を重ねたものではありません。スキーマはTypeScriptで宣言し、移行のファイルはそこから生成します。

形を決めている設計の原則は[アーキテクチャのページ](./architecture/overview.md)にあります。一つの値に書き手は一つ、履歴は追記だけ、検査結果には版があり、データベースが計算していない数値は画面に出しません。

## ライセンス {/* #licensing */}

**LabFlowのアプリケーションのリポジトリは非公開です。** この**ドキュメントのリポジトリは公開**しています。アプリケーションのソースを明かさずに、ドキュメントを検索でき、読み、直せるようにするためです。

## プロジェクトを支援する {/* #supporting-the-project */}

1. **資金で支援する** — [LabFlowを支援する](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow)。
2. **訂正を送る。** ここのページの説明が製品と合わないなら、それはドキュメントの不具合で、メールや問題の報告を送る価値があります。このサイトで大切なのは正確さです。

## LabFlowを引用する {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## 謝辞 {/* #acknowledgements */}

- **React**、**TanStack**（Query、Router）、**React Aria Components** — 動作の土台、ルーティングとデータの層、誰もが操作できる部品。
- **Supabase**と**PostgreSQL** — データベースと、複数の検査室での利用を約束ではなく証明できるものにする行レベルセキュリティ。
- **D3** — 製品のすべてのグラフ。
- **LOINC** — コードの付いた一覧がなければ、検査の名前はただの言葉です。
- **Docusaurus** — 今お読みのもの。

ここのすべてのページは[サイトマップ](/sitemap)に、すべての記事は[ブログ](/blog)に、最新の記事は[フィード](/feed)にあります。自社ブランドのLabFlowを求める検査室は、[ホワイトラベルのライセンスで届くもの](./white-label/what-is-delivered.md)と[設定の進め方](./white-label/setup.md)をお読みください。
