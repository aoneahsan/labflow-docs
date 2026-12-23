---
sidebar_position: 1
slug: /architecture/overview
title: Vue d’ensemble de l’architecture
description: "Comment LabFlow est construit : une application React sur un seul projet Supabase Postgres avec sécurité par ligne, des Edge Functions et Cloudflare Pages."
keywords:
  - architecture de LabFlow
  - Supabase Postgres
  - sécurité par ligne
  - Edge Functions
  - données de santé dans les journaux
  - LIMS React TypeScript
image: /img/labflow-social-card.png
---

# Vue d’ensemble de l’architecture

LabFlow est une application web monopage sur une base de données Postgres hébergée. C’est là toute sa forme.

## Les éléments {/* #the-pieces */}

| Couche | Ce que c’est |
|---|---|
| **Application** | React 19 + TypeScript, construits avec Vite. Navigation par TanStack Router, données du serveur par TanStack Query, formulaires par `react-hook-form` + Zod, composants de base de React Aria Components, styles en Tailwind CSS v4, graphiques en D3 |
| **Base de données** | **Supabase : un seul projet Postgres hébergé**, pour le développement comme pour la production |
| **Autorisations** | **Sécurité par ligne, refus par défaut sur chaque table** |
| **Travail côté serveur** | Edge Functions de Supabase, et fonctions SQL quand le travail est une requête |
| **Envoi de fichiers** | FilesHub, toujours en objets **privés**. Les fichiers n’entrent jamais dans la base de données |
| **Hébergement statique** | **Cloudflare Pages sert les fichiers construits**, et rien d’autre n’y tourne |
| **Erreurs** | Sentry |
| **Statistiques** | Google Analytics 4, Amplitude et Microsoft Clarity |
| **Stockage local** | `strata-storage`, seul accès au stockage du navigateur |
| **Textes** | Chaque texte visible passe par i18next |

## Une seule base, où le développement est la production {/* #one-database-and-dev-is-prod */}

Il y a **un seul projet Supabase**. Il sert au développement et à la production, et c’est une contrainte voulue, pas un oubli : rien ici ne peut être testé sur une copie qui se comporterait autrement que la réalité, et personne ne dispose d’une commande destructrice sur la base.

### Le schéma est en TypeScript {/* #the-schema-is-typescript */}

Tables, colonnes, index, énumérations et règles de sécurité par ligne sont **déclarés en TypeScript** ; les migrations sont générées à partir de ces déclarations et appliquées par l’outil en ligne de commande de Supabase. Une seule source, un seul exécutant, un seul historique.

Les migrations ne vont que vers l’avant ; elles ajoutent et peuvent être rejouées sans effet. Tout ce qui détruit est une décision distincte et explicite.

## Où se fait le travail côté serveur {/* #where-server-side-work-happens */}

À deux endroits, et la séparation est voulue :

- **Des fonctions SQL** quand le travail *est* une requête : les chiffres du tableau de bord, la liste des membres, l’état déduit d’une demande. Chacune s’exécute avec les droits de l’appelant, filtrée par laboratoire et bornée.
- **Des Edge Functions** quand le travail est une suite d’étapes qui ne doit pas se faire à moitié : créer un laboratoire, inviter ou retirer un membre, envoyer une pièce d’identité ou un certificat d’accréditation, rattacher un document numérisé, enregistrer une alerte de sécurité.

Les fonctions du serveur ne donnent jamais au navigateur un droit qu’il n’aurait pas autrement. Quand l’une s’exécute avec des droits élevés, l’auteur est fixé à partir de la session vérifiée et non pris dans la requête.

## Les données des patients ne franchissent pas la frontière {/* #patient-data-does-not-leave-the-boundary */}

**Ni dans une adresse, ni dans un événement statistique, ni dans une ligne de journal, ni dans un rapport d’erreur.**

| Canal | Ce qui l’empêche |
|---|---|
| **Journaux** | Un seul outil de journalisation, et l’usage direct de `console` est partout ailleurs une erreur de construction. Il **retire les valeurs qui ressemblent à des identifiants, quel que soit le nom du champ**, car se fier aux noms seuls laisse passer `notes`, `comment`, `details`, `raw` ; en production, il refuse les objets dont il ne peut pas répondre |
| **Sentry** | Les paramètres de l’adresse sont retirés de l’événement et du fil des actions. Les retirer de l’événement seul ne suffit pas : ce fil note chaque navigation et chaque requête |
| **Google Analytics** | Il fonctionne seulement sur les pages publiques, à partir du premier défilement, appui ou touche de clavier, et il reçoit l’adresse de la page **sans les termes de recherche** |
| **Amplitude** | Il reçoit **le modèle de l’adresse**, jamais l’adresse visitée |
| **Adresses** | Aucun nom, aucune adresse e-mail, aucun matricule n’y figure jamais. Une personne est désignée par une référence imprimable ; un prélèvement, par son numéro |

La seule exception voulue est la recherche de patients, qui inscrit le texte saisi dans `?q=` pour qu’une recherche puisse être partagée et rouverte. L’historique du navigateur n’est pas nettoyé, et c’est le coût restant de cette décision, dit et non caché. L’en-tête de provenance indique le site, et rien de plus.

## Chaque prestataire est facultatif {/* #every-provider-is-optional */}

Sentry, Amplitude, Clarity, Google Analytics et les notifications push dépendent **chacun de leur propre clé**. Sans la clé, le prestataire est entièrement ignoré : l’application fonctionne sans aucun d’eux, et aucune construction n’a besoin d’un secret pour réussir.

## À lire ensuite {/* #read-next */}

- [Cloisonnement et sécurité par ligne](./tenancy-and-rls.md) : comment deux laboratoires partagent une base de données.
- [Dossiers et pistes](./records-and-trails.md) : un seul auteur par valeur, un historique en ajout seul et des résultats versionnés.

Comment un laboratoire est empêché de lire les lignes d’un autre est le sujet de [cloisonnement et sécurité par ligne](./tenancy-and-rls.md). D’où chaque élément est servi se trouve dans [hébergement et publication](../deployment/overview.md), et ce qui a changé dans le [journal des modifications](../changelog.md).
