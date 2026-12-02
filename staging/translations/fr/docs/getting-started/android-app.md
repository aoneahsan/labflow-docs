---
slug: /getting-started/android-app
title: L’application Android
description: L’application LabFlow sur Google Play reprend le site dans une interface native, avec connexion Google dans le navigateur du téléphone et mises à jour signées.
keywords:
  - application Android LabFlow
  - gestion de laboratoire sur Android
image: /img/labflow-social-card.png
---

# L’application Android

:::info[Disponible sur Google Play]
L’application Android est disponible sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). La version accessible dans le navigateur à [labflow.aoneahsan.com](https://labflow.aoneahsan.com) est la même application.
:::

LabFlow sur Android reprend **la même application que le site**, dans une enveloppe native Capacitor. Les écrans, les rôles et les données sont identiques ; il n’existe pas de version mobile réduite. Le nom du paquet est com.aoneahsan.labflow.

Il n’existe **aucune application iOS**.

## Ce qu’ajoute l’enveloppe native

| Fonction | Comportement |
|---|---|
| **Connexion Google dans le navigateur du téléphone** | Google refuse la connexion dans une vue Web intégrée. L’application ouvre donc le navigateur, puis revient à LabFlow par labflow://auth/callback. |
| **Mises à jour à distance** | Une nouvelle version Web peut atteindre l’application sans sortie en boutique. Chaque mise à jour est signée et sa signature vérifiée avant installation. L’application demande votre accord ; elle ne s’actualise pas en silence. |
| **Mises à jour intégrées à Google Play** | Si une nouvelle version est publiée sur Google Play, l’application peut la proposer. Cette fonction exige une installation depuis Google Play. |
| **Demande d’avis dans l’application** | Elle reste rare : après au moins cinq lancements et trois jours depuis le premier, jamais deux fois dans une période de 120 jours. |

Ces fonctions ne se chargent pas sur le site Web.

## Autorisations

La [page des autorisations](https://labflow.aoneahsan.com/app-permissions) explique chaque autorisation Android et ce qui se passe si vous la refusez. La [fiche Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) indique que LabFlow **contient des annonces** et présente la déclaration actuelle sur la sécurité des données. Les autorisations dépendent des fonctions utilisées et de la version installée ; l’application ne les demande pas toutes au démarrage.

## Liens

Les liens vers labflow.aoneahsan.com s’ouvrent dans l’application installée depuis Google Play dès que l’empreinte de signature Play est publiée. Jusque-là, ils s’ouvrent dans le navigateur. Le schéma labflow:// fonctionne dans les deux cas.

**À lire aussi :** [Premiers pas](./quick-start.md) · [Se repérer dans LabFlow](./finding-your-way-around.md)
