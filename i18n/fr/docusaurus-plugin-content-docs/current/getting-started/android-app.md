---
slug: /getting-started/android-app
title: L’application Android
description: "L’application Android de LabFlow sur Google Play : la même que le site, avec connexion Google par le navigateur du système et mises à jour à distance signées."
keywords:
  - LabFlow Android
  - application Android LIMS
  - Capacitor Android
  - mises à jour à distance
image: /img/labflow-social-card.png
---

# L’application Android

:::info[Sur Google Play]
L’application Android est sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). LabFlow dans un navigateur, sur [labflow.aoneahsan.com](https://labflow.aoneahsan.com), est la même application.
:::

L’application Android est **la même application que le site**, emballée dans une coque native (Capacitor). Les écrans, les rôles et les données sont identiques ; il n’existe pas de version mobile réduite. Le nom du paquet est `com.aoneahsan.labflow`.

Il n’y a **pas d’application iOS**, sous aucune forme.

## Ce qu’ajoute la coque native {/* #what-the-native-shell-adds */}

| Fonction | Ce qu’elle fait |
|---|---|
| **Connexion Google par le navigateur du système** | Google refuse la connexion dans une vue web intégrée : l’application ouvre donc le navigateur du téléphone, puis revient sur `labflow://auth/callback` |
| **Mises à jour à distance** | Une nouvelle version web arrive dans l’application sans passer par la boutique. Chaque mise à jour est signée et sa signature vérifiée avant l’installation. L’application demande avant d’installer ; elle ne se met jamais à jour en silence |
| **Mises à jour Play dans l’application** | Quand une version plus récente existe en boutique, l’application la propose. Cela ne fonctionne que sur une version installée depuis Google Play |
| **Demande d’avis dans l’application** | Rarement, au plus : après au moins cinq ouvertures, au moins trois jours après la première, et jamais deux fois en 120 jours |

Rien de tout cela ne se charge sur le site.

## Autorisations {/* #permissions */}

La [page des autorisations de l’application](https://labflow.aoneahsan.com/app-permissions) explique chaque autorisation Android et ce qui se passe quand vous la refusez. La [fiche Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) indique que LabFlow **contient des annonces** et donne sa déclaration actuelle sur la sécurité des données. Les autorisations dépendent de la fonction utilisée et de la version installée ; l’application ne les demande pas toutes à l’ouverture.

## Liens {/* #links */}

Sur une version provenant de Google Play, les liens vers `labflow.aoneahsan.com` s’ouvrent dans l’application une fois l’empreinte de signature de Play publiée ; d’ici là, ils s’ouvrent dans le navigateur. Le schéma `labflow://` fonctionne dans les deux cas.

**À lire aussi :** [Démarrage rapide](./quick-start.md) · [Se repérer](./finding-your-way-around.md)
