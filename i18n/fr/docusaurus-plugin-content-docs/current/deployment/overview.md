---
sidebar_position: 1
slug: /deployment/overview
title: Hébergement et publication
description: "Où tourne LabFlow : Cloudflare Pages pour les fichiers de l’application, Supabase pour ses données, et GitHub Pages pour cette documentation avec Pagefind."
keywords:
  - hébergement de LabFlow
  - Cloudflare Pages
  - documentation sur GitHub Pages
  - recherche Pagefind
  - publication de la documentation
image: /img/labflow-social-card.png
---

# Hébergement et publication

## Où tourne LabFlow {/* #where-labflow-runs */}

LabFlow est un **produit hébergé**. Il n’y a ni version à héberger soi-même, ni programme d’installation, ni offre sur site.

| | |
|---|---|
| **L’application** | Construite en fichiers statiques et servie par **Cloudflare Pages** sur [labflow.aoneahsan.com](https://labflow.aoneahsan.com) |
| **Les données** | Un seul projet **Supabase Postgres** hébergé |
| **Le travail côté serveur** | Les Edge Functions de Supabase |
| **L’application Android** | La même version web dans une enveloppe native, sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) : voyez [l’application Android](../getting-started/android-app.md) |

Le rôle de Cloudflare commence et finit avec les fichiers servis ; les données et la connexion relèvent de Supabase : voyez [l’architecture](../architecture/overview.md).

## Comment cette documentation est publiée {/* #how-this-documentation-is-published */}

Ce site est un **dépôt public séparé**, construit avec Docusaurus et publié à la main sur **GitHub Pages** une fois sa version locale vérifiée. Envoyer des changements sur la branche source ne publie rien à lui seul. Le code source de l’application est privé ; garder la documentation à part est ce qui lui permet d’être publique, indexée et corrigeable.

Le dépôt étant public, **aucun identifiant secret n’y a sa place**. Toutes les valeurs de configuration y sont des exemples, et la construction n’a jamais besoin d’un secret pour réussir.

### Recherche {/* #search */}

La recherche utilise **Pagefind**, qui indexe le HTML statique produit, dans une étape après la construction. Elle fonctionne entièrement dans le navigateur : ni robot d’indexation, ni service tiers, ni compte, et aucune requête ne quitte la page quand vous cherchez. `yarn build` suffit à produire un index qui fonctionne.

### La construction vérifie les liens {/* #the-build-is-the-link-checker */}

Le site est réglé pour **échouer à la construction sur un lien interne rompu** : un lien d’ici mène donc quelque part, ou le site n’est pas publié. Une page dont la cible a été supprimée est une erreur de construction, pas une page introuvable découverte par un lecteur.
