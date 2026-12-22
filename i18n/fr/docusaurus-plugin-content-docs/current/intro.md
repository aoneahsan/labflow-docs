---
sidebar_position: 1
slug: /intro
title: Introduction à LabFlow
description: "LabFlow est un logiciel pour laboratoires d’analyses, avec un annuaire public et des portails pour patients et cliniciens. Ce qu’il est, et ce qu’il n’est pas."
keywords:
  - LabFlow
  - LIMS
  - système de gestion de l’information de laboratoire
  - LIMS multi-laboratoires
  - logiciel de laboratoire d’analyses
  - LIMS Supabase Postgres
  - sécurité par ligne
  - chaîne de traçabilité des prélèvements
image: /img/labflow-social-card.png
---

# Introduction à LabFlow

**LabFlow est un système de gestion de l’information de laboratoire (LIMS) partagé par plusieurs laboratoires d’analyses, précédé d’une place publique où les patients trouvent un laboratoire et où les laboratoires demandent à figurer.** Les deux moitiés forment le produit. Là où elles se rencontrent, le LIMS du laboratoire fait référence et la place publique lit ce qu’il contient.

Il est en ligne sur **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)** et il est réalisé par l’équipe LabFlow.

:::info[Cette documentation décrit ce qui est réalisé]
Chaque page décrit un comportement que l’application a aujourd’hui. Ce qui **n’est pas** réalisé, et ce qui l’est sans être encore livré, se trouve dans [État et limites](./roadmap.md).
:::

## Les deux moitiés {/* #the-two-halves */}

**La place publique** est ouverte à tous : les pages de présentation et les pages juridiques, un blog, des pages de comparaison, un `/sitemap` et un `/feed` tirés du registre des routes, et un annuaire de laboratoires où chaque fiche montre ce que le laboratoire a déclaré sur lui-même et qu’une personne de l’équipe LabFlow a relu.

**Le système de laboratoire** est l’endroit où travaille un laboratoire connecté : patients, catalogue d’analyses codé, bilans et intervalles de référence, demandes, prélèvements et leur chaîne de traçabilité, enregistrement, étiquettes, saisie des résultats, vérification et diffusion, et un tableau de bord opérationnel. Autour de cet axe se trouvent la facturation, le stock et le matériel, le contrôle qualité, la conformité et l’audit, les documents et les processus, les rendez-vous et le prélèvement à domicile, les rapports et analyses, et les registres de recherche, de population et de télémédecine.

## Qui l’utilise {/* #who-uses-it */}

| Qui | Où |
|---|---|
| **Personnel du laboratoire** : propriétaire, responsable, pathologiste, technicien principal, technicien, responsable qualité, préleveur, agent d’accueil, agent de facturation | Le système de laboratoire, avec un menu construit pour chaque rôle |
| **Patients** | Le [portail patient](./user-guide/patient-portal.md) |
| **Cliniciens** | Le [portail clinicien](./user-guide/clinician-portal.md) |
| **L’équipe LabFlow** | [Administration de la plateforme](./user-guide/platform-administration.md) |

## Où l’utiliser {/* #where-to-use-it */}

LabFlow est une application web sur [labflow.aoneahsan.com](https://labflow.aoneahsan.com), qui s’adapte du téléphone à l’ordinateur. Une [application Android](./getting-started/android-app.md) de ce même produit est sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). Il n’y a **pas d’application iOS**, ni d’extension de navigateur, ni de module pour dossier médical.

**D’autres systèmes peuvent lire LabFlow, et seulement le lire.** Il y a une API avec des clés d’accès et un document OpenAPI, une connexion MCP pour les assistants, des webhooks et des flux de calendrier. Aucune connexion du personnel ne peut voir qui est un patient. Le [guide des développeurs](./developers/index.md) indique ce que chacun atteint.

**Il n’y a aucune interface directe avec un automate, un dossier médical ou un système hospitalier.** HL7 v2 et FHIR R4 sont [exportés et importés sous forme de fichiers](./user-guide/interoperability.md).

## Les technologies, en un paragraphe {/* #the-stack-in-one-paragraph */}

LabFlow est une application monopage en React 19 + TypeScript construite avec Vite, routée par TanStack Router, avec l’état serveur dans TanStack Query, les formulaires dans `react-hook-form` + Zod, des composants accessibles issus de React Aria Components, les styles en Tailwind CSS v4, les graphiques en D3, et tous les textes visibles qui passent par i18next. Son serveur est **Supabase : un seul projet Postgres hébergé, pour le développement comme pour la production**, où la sécurité est **la sécurité par ligne, avec refus par défaut sur chaque table**. Le travail côté serveur qui demande plus qu’une requête s’exécute dans des Edge Functions de Supabase. Les fichiers envoyés vont à FilesHub en objets privés, jamais dans la base de données. Les erreurs vont à Sentry, sans la chaîne de requête. **Cloudflare Pages sert les fichiers statiques construits.** Aucune donnée de patient n’y est conservée.

Voyez [Architecture](./architecture/overview.md) pour comprendre comment ces éléments s’assemblent.

## Se connecter {/* #signing-in */}

**L’authentification se fait avec Google, par Supabase, et LabFlow ne détient aucun mot de passe à lui.** Votre laboratoire associe un compte Google à votre fiche d’utilisateur, et ce compte est votre clé : le laboratoire peut donc la retirer sans attendre qui que ce soit ici. La validation en deux étapes que votre organisation exige déjà d’un compte Google s’applique avant même d’arriver à LabFlow.

Après le compte vient le laboratoire : un compte peut avoir une affiliation dans plusieurs laboratoires, et celui que vous choisissez détermine votre rôle et tout ce que vous voyez. [Premiers pas](./getting-started/quick-start.md) vous guide.

## La conformité, dite franchement {/* #on-compliance-said-honestly */}

**LabFlow est attentif à HIPAA. Il n’est pas « conforme à HIPAA », et aucun logiciel ne peut l’être** : la conformité est la propriété d’une organisation et de ses processus, pas d’un produit. Ce que LabFlow apporte, c’est la partie technique : le cloisonnement des laboratoires imposé dans la base de données, l’accès au strict nécessaire, des pistes d’audit auxquelles on ajoute sans jamais les modifier, et des envois d’erreurs et de statistiques qui ne portent jamais de données de patients. Le travail réglementaire (votre analyse de risques, vos contrats, la formation de votre personnel) reste le vôtre.

LabFlow n’a aucune autorisation de la FDA, aucune accréditation CAP ou CLIA et aucune attestation SOC 2.

## À qui il s’adresse {/* #who-it-is-for */}

Aux laboratoires d’analyses indépendants et aux laboratoires de référence qui veulent réunir patients, demandes, prélèvements et résultats dans un seul système, avec une vraie chaîne de traçabilité et un vrai contrôle avant diffusion. S’il vous faut une interface directe avec un automate ou un dossier médical, lisez d’abord [État et limites](./roadmap.md) : LabFlow n’en a pas.

## Comment cette documentation est organisée {/* #how-this-documentation-is-organised */}

- **[Premiers pas](./getting-started/quick-start.md)** : créer un compte, créer un laboratoire ou en rejoindre un, se repérer.
- **[Guide d’utilisation](./user-guide/overview.md)** : une page par partie livrée du produit, y compris les portails patient et clinicien et l’administration de la plateforme.
- **[Architecture](./architecture/overview.md)** : la base de données, la séparation des laboratoires et la sécurité par ligne, et les règles d’intégrité des dossiers.
- **[État et limites](./roadmap.md)** : ce qui n’est pas réalisé, et ce qui l’est sans être encore livré.
- **[À propos de LabFlow](./author.md)** : comment joindre l’équipe LabFlow.

**Suite :** [Démarrage rapide →](./getting-started/quick-start.md)
