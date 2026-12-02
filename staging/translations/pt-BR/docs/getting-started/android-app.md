---
slug: /getting-started/android-app
title: O aplicativo para Android
description: O aplicativo LabFlow no Google Play oferece as mesmas telas e dados do site, com login do Google pelo navegador do celular e atualizações assinadas.
keywords:
  - aplicativo Android do LabFlow
  - gestão de laboratórios no Android
image: /img/labflow-social-card.png
---

# O aplicativo para Android

:::info[Disponível no Google Play]
O aplicativo para Android está no [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). O LabFlow em [labflow.aoneahsan.com](https://labflow.aoneahsan.com) é o mesmo aplicativo no navegador.
:::

O aplicativo para Android é **o mesmo sistema do site**, dentro de uma estrutura nativa feita com Capacitor. As telas, funções e informações são iguais; não há uma edição móvel reduzida. O identificador do pacote é com.aoneahsan.labflow.

**Não existe aplicativo para iOS.**

## O que a estrutura nativa acrescenta

| Recurso | Como funciona |
|---|---|
| **Login do Google pelo navegador do sistema** | O Google não permite login em uma visualização Web incorporada. Por isso, o aplicativo abre o navegador do celular e retorna por labflow://auth/callback. |
| **Atualizações remotas** | Uma nova versão Web pode chegar ao aplicativo sem uma nova publicação na loja. Cada atualização é assinada e sua assinatura é conferida antes da instalação. O aplicativo pede sua autorização; não atualiza em silêncio. |
| **Atualizações pelo Google Play** | Quando há uma versão mais nova na loja, o aplicativo pode oferecê-la. O recurso só funciona em instalações feitas pelo Google Play. |
| **Pedido de avaliação** | É raro: depois de pelo menos cinco aberturas e três dias da primeira, nunca duas vezes em 120 dias. |

Esses recursos não são carregados no site.

## Permissões

A [página de permissões](https://labflow.aoneahsan.com/app-permissions) explica cada permissão do Android e o que ocorre se você a recusar. A [página no Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) informa que o LabFlow **contém anúncios** e apresenta a declaração atual de segurança de dados. As permissões dependem do recurso usado e da versão instalada; o aplicativo não pede todas ao abrir.

## Links

Os links para labflow.aoneahsan.com serão abertos no aplicativo instalado pelo Google Play assim que a impressão digital da assinatura do Play for publicada. Até lá, abrem no navegador. O esquema labflow:// funciona nos dois casos.

**Veja também:** [Primeiros passos](./quick-start.md) · [Como se orientar no LabFlow](./finding-your-way-around.md)
