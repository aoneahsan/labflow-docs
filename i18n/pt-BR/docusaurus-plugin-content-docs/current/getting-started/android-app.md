---
slug: /getting-started/android-app
title: O aplicativo Android
description: "O aplicativo Android do LabFlow no Google Play: o mesmo do site, com login do Google pelo navegador do sistema, atualizações remotas assinadas e as do Play."
keywords:
  - LabFlow para Android
  - aplicativo LIMS para Android
  - Capacitor Android
  - atualizações remotas
image: /img/labflow-social-card.png
---

# O aplicativo Android

:::info[No Google Play]
O aplicativo Android está no [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). O LabFlow no navegador, em [labflow.aoneahsan.com](https://labflow.aoneahsan.com), é o mesmo aplicativo.
:::

O aplicativo Android é **o mesmo aplicativo do site**, empacotado em uma estrutura nativa (Capacitor). As telas, as funções e os dados são idênticos; não há uma edição reduzida para celular. O nome do pacote é `com.aoneahsan.labflow`.

**Não há aplicativo para iOS**, de nenhum tipo.

## O que a estrutura nativa acrescenta {/* #what-the-native-shell-adds */}

| Recurso | O que ele faz |
|---|---|
| **Login com Google pelo navegador do sistema** | O Google recusa o login dentro de uma página embutida, então o aplicativo abre o navegador do celular e volta em `labflow://auth/callback` |
| **Atualizações remotas** | Uma nova versão web chega ao aplicativo sem uma publicação na loja. Toda atualização é assinada, e a assinatura é conferida antes da instalação. O aplicativo pergunta antes de instalar; ele nunca se atualiza em silêncio |
| **Atualizações do Play dentro do aplicativo** | Quando existe uma versão mais nova na loja, o aplicativo a oferece. Só funciona em uma versão instalada pelo Google Play |
| **Pedido de avaliação** | Feito raramente: depois de pelo menos cinco aberturas, pelo menos três dias após a primeira, e nunca duas vezes em 120 dias |

Nada disso é carregado no site.

## Permissões {/* #permissions */}

A [página de permissões do aplicativo](https://labflow.aoneahsan.com/app-permissions) explica cada permissão do Android e o que acontece quando você a recusa. A [página no Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) indica que o LabFlow **contém anúncios** e traz a declaração atual de segurança dos dados. As permissões dependem do recurso que você usa e da versão instalada; o aplicativo não pede todas ao abrir.

## Links {/* #links */}

Os links para `labflow.aoneahsan.com` abrem no aplicativo, em uma versão do Google Play, assim que a impressão digital da assinatura do Play for publicada; até lá, abrem no navegador. O esquema `labflow://` funciona nos dois casos.

**Relacionados:** [Primeiros passos](./quick-start.md) · [Como se orientar](./finding-your-way-around.md)
