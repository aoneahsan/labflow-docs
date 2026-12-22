---
sidebar_position: 1
slug: /deployment/overview
title: Hospedagem e publicação
description: "Onde o LabFlow roda: Cloudflare Pages para os arquivos do aplicativo, Supabase hospedado para os dados, e GitHub Pages para estes documentos, com busca local."
keywords:
  - hospedagem do LabFlow
  - Cloudflare Pages
  - documentação no GitHub Pages
  - busca com Pagefind
  - publicação da documentação
image: /img/labflow-social-card.png
---

# Hospedagem e publicação

## Onde o LabFlow roda {/* #where-labflow-runs */}

O LabFlow é um **produto hospedado**. Não há distribuição para hospedar por conta própria, nem instalador, nem opção de instalação local.

| | |
|---|---|
| **O aplicativo** | Compilado em arquivos estáticos e servido pelo **Cloudflare Pages** em [labflow.aoneahsan.com](https://labflow.aoneahsan.com) |
| **Os dados** | Um projeto **Postgres hospedado no Supabase** |
| **O trabalho no servidor** | Edge Functions do Supabase |
| **O aplicativo Android** | A mesma versão web dentro de um aplicativo nativo, no [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow): veja [o aplicativo Android](../getting-started/android-app.md) |

O papel do Cloudflare começa e termina em servir arquivos; os dados e o login são do Supabase: veja [arquitetura](../architecture/overview.md).

## Como esta documentação é publicada {/* #how-this-documentation-is-published */}

Este site é um **repositório separado e público**, feito com Docusaurus e publicado à mão no **GitHub Pages** depois que a versão local é conferida. Enviar mudanças ao repositório, por si só, não publica uma versão nova. O código do aplicativo é privado; é manter os documentos à parte que permite que eles sejam públicos, indexados e corrigíveis.

Como o repositório é público, **nenhuma credencial, de tipo nenhum, deve estar nele**. Todo valor de configuração daqui é um exemplo, e a compilação nunca precisa de um segredo para dar certo.

### Busca {/* #search */}

A busca é o **Pagefind**, que indexa o HTML estático gerado, em um passo depois da compilação. Ela roda inteira no navegador: sem robô de indexação, sem serviço de terceiros, sem conta, e nenhum pedido sai da página quando você busca. `yarn build`, sozinho, produz um índice que funciona.

### A compilação é quem confere os links {/* #the-build-is-the-link-checker */}

O site está configurado para **interromper a compilação quando há um link interno quebrado**, e é por isso que, aqui, ou um link funciona ou o site não é publicado. Uma página cujo destino foi excluído é um erro de compilação, não um 404 descoberto por quem lê.
