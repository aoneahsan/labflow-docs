---
sidebar_position: 2
slug: /architecture/tenancy-and-rls
title: Cloisonnement et sécurité par ligne
description: "Comment deux laboratoires partagent une base LabFlow sans jamais se voir : l’affiliation comme référence, le rôle porté par elle, et le refus par défaut."
keywords:
  - base de données multi-laboratoire
  - sécurité par ligne
  - règle RLS
  - cloisonnement des laboratoires
  - sécurité Postgres
  - refus par défaut
image: /img/labflow-social-card.png
---

# Cloisonnement et sécurité par ligne

Deux laboratoires partagent une base de données et ne voient jamais les patients, les demandes ni les résultats l’un de l’autre. **C’est la base de données qui l’impose, pas l’application.**

## L’affiliation est la référence {/* #membership-is-the-record */}

Un laboratoire est un espace cloisonné. Le lien d’une personne avec lui est une **ligne d’affiliation**, qui porte le rôle, le périmètre de diffusion, qui l’a accordé et sa dernière activité.

**Le rôle est porté par l’affiliation, jamais par le profil.** Une personne peut travailler dans deux laboratoires avec des rôles différents : pathologiste dans l’un et responsable qualité dans l’autre est une situation ordinaire, pas un cas limite. Une seule colonne `role` sur la personne rend cela impossible à représenter, et la réparation habituelle consiste à la recopier aussi sur l’affiliation. Les deux finissent alors par se contredire, et l’autorisation dépend de celle que la requête a lue.

## Refus par défaut, sur chaque table {/* #deny-by-default-on-every-table */}

Chaque table a la sécurité par ligne activée et une **règle explicite**. Il n’y a pas de règle fourre-tout, ni de table lisible parce que personne n’a écrit de règle pour elle.

Deux exigences en découlent, et les deux sont vérifiées :

**Une règle doit pouvoir se prouver à partir des filtres mêmes de la requête.** Une règle qui lit le `tenant_id` d’une ligne oblige chaque liste, chaque comptage et chaque agrégat à porter lui-même ce filtre. Une requête qui ne l’a pas est refusée, au lieu de ne rien renvoyer en silence, ce qui est la panne qui ressemble à une base vide.

**Chaque table est livrée avec un bloc de droits qui ferme quatre rôles.** La sécurité par ligne décide quelles *lignes* voit un appelant ; les droits sur la table décident s’il peut y toucher tout court, et les réglages par défaut de Postgres sont plus généreux qu’ils n’en ont l’air. Les deux sont déclarés avec la table, et les deux sont vérifiés dans la base en service, pas dans les fichiers censés les avoir écrits.

Le rôle anonyme ne détient **rien** sur aucune table de l’application.

## Les lectures qu’une règle ne suffit pas à exprimer {/* #reads-that-need-more-than-a-policy-can-express */}

La sécurité par ligne filtre **des lignes, pas des colonnes**. Certaines lectures ont besoin, légitimement, de montrer une colonne de la fiche d’un collègue et pas une autre : un nom et un e-mail professionnel, mais pas un numéro de téléphone personnel.

Ces lectures sont des **fonctions**, pas des lectures de table : elles renvoient exactement ce qu’affiche la page approuvée, exactement aux rôles que nomme la règle, et elles bornent elles-mêmes la taille de leur page. C’est plus étroit que d’accorder la lecture de toute la table aux membres du même laboratoire, ce qui en exposerait toutes les colonnes.

## Le budget de lecture {/* #the-fetch-budget */}

Aucune liste ne charge une table pour la filtrer dans le navigateur. **Vingt lignes par défaut, cinquante au maximum**, et c’est la base de données qui filtre, trie et compte.

## Ce qui est vérifié, et comment {/* #what-is-checked-and-how */}

Les règles, les droits et l’état de la sécurité par ligne sont vérifiés **dans les catalogues de la base elle-même**, pas dans les fichiers de migration. Une migration dont le bloc de droits n’a jamais été appliqué laisse une table sur les réglages par défaut de Postgres pendant que tous les fichiers du dépôt disent le contraire. C’est arrivé une fois ici, et c’est pourquoi la vérification lit la base.

Pour le côté humain des mêmes règles, voyez [les rôles, le droit de diffuser et le retrait d’un accès](../user-guide/users-and-access.md). La vue plus large est dans la [vue d’ensemble de l’architecture](./overview.md).
