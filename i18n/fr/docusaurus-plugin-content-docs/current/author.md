---
sidebar_position: 99
slug: /author
sidebar_label: "À propos de LabFlow"
title: "À propos de LabFlow et comment joindre l’équipe"
description: "Qui fait LabFlow et comment joindre l’équipe : contact, corrections de cette documentation, soutien au projet, citation et logiciels libres sur lesquels il repose."
keywords:
  - LabFlow
  - équipe LabFlow
  - contacter LabFlow
  - citer LabFlow
  - LIMS
image: /img/labflow-social-card.png
---

# À propos de LabFlow

LabFlow est un système de gestion de laboratoire (LIMS) multi-laboratoire pour les laboratoires d’analyses médicales, conçu, construit et entretenu par **l’équipe LabFlow**.

## Joindre l’équipe LabFlow {/* #contact-the-labflow-team */}

| Moyen | |
|---|---|
| **E-mail** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **Corrections de la documentation** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs) : signalements et propositions de modification |
| **Soutenir le projet** | [Soutenir LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

Si vous voulez LabFlow dans votre laboratoire, l’e-mail est le moyen le plus rapide.

## Avec quoi LabFlow est construit {/* #what-labflow-is-built-with */}

React 19 et TypeScript devant, un seul projet Supabase Postgres hébergé derrière, et la sécurité par ligne comme véritable frontière d’accès, au lieu d’une couche de contrôles applicatifs posée sur une base ouverte. Le schéma est déclaré en TypeScript et les migrations en sont générées.

Les principes de conception qui lui donnent sa forme sont dans les [pages d’architecture](./architecture/overview.md) : un seul auteur par valeur, des pistes en ajout seul, des résultats versionnés, et aucun nombre à l’écran que la base de données n’ait calculé.

## Licence {/* #licensing */}

Le **dépôt de l’application LabFlow est privé**. Ce **dépôt de documentation est public** : la documentation peut ainsi être indexée, lue et corrigée sans exposer le code source de l’application.

## Soutenir le projet {/* #supporting-the-project */}

1. **Contribuer financièrement** : [Soutenir LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow).
2. **Envoyer des corrections.** Si une page d’ici décrit quelque chose qui ne correspond pas au produit, c’est un défaut de la documentation, et il mérite un e-mail ou un signalement. L’exactitude est la raison d’être de ce site.

## Citer LabFlow {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## Remerciements {/* #acknowledgements */}

- **React**, **TanStack** (Query, Router) et **React Aria Components** : l’environnement d’exécution, la navigation et les données, et les composants accessibles.
- **Supabase** et **PostgreSQL** : la base de données, et la sécurité par ligne qui fait du cloisonnement des laboratoires une chose prouvable et non promise.
- **D3** : tous les graphiques du produit.
- **LOINC** : sans catalogue codé, un nom d’analyse n’est qu’un mot.
- **Docusaurus** : ce que vous êtes en train de lire.

Toutes les pages figurent dans le [plan du site](/sitemap), tous les articles dans [le blog](/blog), et [le flux](/feed) donne les plus récents. Un laboratoire qui veut sa propre version à sa marque lira [ce que livre une licence en marque blanche](./white-label/what-is-delivered.md) et [comment elle se met en place](./white-label/setup.md).
