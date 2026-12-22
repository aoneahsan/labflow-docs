---
sidebar_position: 10
slug: /user-guide/result-review-and-release
title: Vérification et diffusion des résultats
description: "Diffuser des résultats dans LabFlow : la file de vérification, qui peut diffuser et dans quelles disciplines, l’escalade des valeurs critiques et les rectifications."
keywords:
  - diffusion des résultats
  - validation des résultats
  - escalade d’une valeur critique
  - contrôle delta
  - résultat rectifié
  - contrôle avant diffusion
image: /img/labflow-social-card.png
---

# Vérification et diffusion des résultats

**`/results/review`** : *rien ne parvient à un clinicien tant qu’une personne, ici, ne l’a pas décidé*.

C’est le seul écran de LabFlow qui diffuse un résultat.

## La file {/* #the-queue */}

Les résultats saisis arrivent ici **dès qu’une valeur est entrée à la paillasse**. Il n’y a pas de traitement par lots et rien n’attend une heure prévue.

Le contrôle delta, c’est-à-dire ce résultat face au précédent du même patient, **se trouve ici, pas sur un compte rendu**. Une hémoglobine qui a bougé de plusieurs unités depuis hier est soit une vraie urgence, soit un tube mal étiqueté, et les deux demandent une personne maintenant, avant la diffusion et non après.

## Qui peut diffuser {/* #who-may-release */}

Diffuser est une propriété du rôle. Quatre rôles l’ont : **technicien principal, pathologiste, responsable du laboratoire et responsable qualité.**

La personne qui a saisi un résultat ne peut pas le diffuser, quel que soit son rôle.

Au rôle s’ajoute le **périmètre de diffusion** : les disciplines qu’une affiliation donnée peut diffuser, accordées dans [`/users`](./users-and-access.md) à côté du rôle. Un périmètre vide veut dire *saisie uniquement*.

Les deux sont imposés **dans la base de données**, pas seulement à l’écran. Une personne qui n’a pas le rôle, ou qui diffuse hors de ses disciplines, est refusée par la base même si la requête n’est jamais passée par la page.

## Résultats critiques et escalade {/* #critical-results-and-escalation */}

Une valeur critique est une obligation de communiquer, pas une couleur.

1. **L’escalade est enregistrée** : qui a été prévenu, quand, par quel moyen. L’enregistrer **ne diffuse pas le résultat**.
2. **Le résultat reste bloqué** jusqu’à l’accusé de réception du clinicien. Une escalade lancée puis oubliée est un point ouvert, et la file la montre comme telle.
3. **L’accusé de réception clôt l’escalade et débloque la diffusion.** Ne l’enregistrez que lorsque le clinicien a réellement confirmé : c’est sur ce fait que repose le contrôle avant diffusion.

Les moyens sont le téléphone, en personne, un message sécurisé, ou autre.

:::note[LabFlow enregistre l’appel ; il ne le passe pas]
Il n’y a ni appel téléphonique automatique ni envoi automatique de télécopie.
:::

## Règles de validation {/* #validation-rules */}

**`/results/validation-rules`** : *des règles qui lisent chaque résultat et n’ont le droit d’en diffuser aucun*.

Une règle peut **retenir** un résultat ou l’**escalader**. Aucune ne peut le diffuser. Elles ne changent pas qui peut diffuser ; elles changent ce qu’un vérificateur doit établir par lui-même.

Sans règle définie, chaque résultat arrive à la vérification sans suggestion : c’est sûr mais lent, car le vérificateur lit chacun en partant de zéro.

**Un changement de règle ne s’applique pas au passé.** Il régit les résultats produits après lui, exactement comme un changement d’intervalle de référence.

## Rectifier : une nouvelle version, jamais une modification {/* #amendment-a-new-version-never-an-edit */}

Il n’y a volontairement pas d’état appelé `amended`, et il ne figure pas dans le filtre.

Un résultat diffusé puis corrigé devient une **nouvelle version**, avec une référence à la ligne qu’elle remplace, et **la ligne remplacée reste diffusée et reste vraie au moment où elle a été diffusée**. C’est la valeur sur laquelle un clinicien a réellement agi, et c’est précisément celle que demande une enquête. L’écraser détruirait la trace de ce qu’on savait à ce moment-là.

Toute version après la première **exige un motif**, imposé par la base de données et non par une convention.

## Les états utilisés {/* #the-statuses-in-use */}

`pending` · `in_progress` · `entered` · `released` · `rejected` · `cancelled`

Deux autres valeurs, `preliminary` et `validated`, existent dans le vocabulaire et **ne sont jamais écrites aujourd’hui** : voyez [État et limites](../roadmap.md#two-result-statuses-that-exist-but-are-never-written).

Deux pages se trouvent derrière celle-ci : [saisir un résultat à la paillasse](./result-entry.md), qui la précède, et [le contrôle qualité](./quality-control.md), qui peut l’arrêter. Qui peut diffuser quel secteur se décide dans [utilisateurs et accès](./users-and-access.md).
