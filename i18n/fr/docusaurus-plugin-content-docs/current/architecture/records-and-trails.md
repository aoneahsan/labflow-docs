---
sidebar_position: 3
slug: /architecture/records-and-trails
title: Dossiers et pistes
description: "Les règles d’enregistrement de LabFlow : un seul auteur par valeur, des valeurs déduites de pistes en ajout seul, et des rectifications en nouvelles versions."
keywords:
  - piste d’audit en ajout seul
  - un seul auteur par valeur
  - modèle d’état d’un résultat
  - versions d’un résultat
  - résultat rectifié
  - intégrité des données
image: /img/labflow-social-card.png
---

# Dossiers et pistes

Trois règles décident de la façon dont LabFlow stocke tout ce qui compte. Chacune existe parce que son absence a été mesurée dans l’application que celle-ci remplace.

## Un seul auteur par valeur {/* #one-writer-per-value */}

**Tout ce qui est déduit est écrit par un seul chemin, et aucun rôle client ne peut l’écrire directement.**

Le cas le plus clair est l’état d’un prélèvement. C’est un cache de la dernière ligne de traçabilité, et **aucun rôle n’a le droit de le mettre à jour** : une seule fonction le recalcule à partir de toute la chaîne chaque fois qu’un événement s’ajoute. C’est ce qui empêche l’état et la chaîne de se contredire.

La règle qui en découle est moins évidente, et c’est elle qu’on oublie : **la contrainte vit dans le calcul, pas chez l’appelant.** Refuser un ajout interdit dans l’écran qui le fait corrige le chemin que prend une personne ; cela ne fait rien pour les autres chemins. Une règle imposée seulement là où quelqu’un la voit n’est pas une règle que possèdent les données.

## On ajoute aux pistes, on ne les modifie jamais {/* #trails-are-appended-never-edited */}

| Piste | Ce qu’elle enregistre |
|---|---|
| **Traçabilité** | Chaque main par laquelle est passé un prélèvement : qui, quand, où, dans quel état |
| **Événements d’affiliation** | Invité, accepté, connecté, rôle changé, périmètre changé ou vidé, accès retiré ou rétabli |
| **Événements de résultat** | Saisi, changé d’état, rectifié, et chaque règle qui s’est déclenchée |
| **Événements d’authentification** | Les connexions et les alertes de sécurité, **écrites uniquement par le serveur** |

Rien n’y modifie une ligne, et aucun rôle client n’y détient le droit d’ajouter, de modifier ou de supprimer. La piste des affiliations est écrite par un **déclencheur de la base de données** : tout auteur est donc enregistré, pas seulement ceux qui sont passés par la page.

La piste d’authentification est volontairement réservée au serveur : l’alerte de nouvel appareil se décide à partir de ces lignes, et un client capable d’écrire son propre historique d’appareils pourrait faire taire l’alerte qui le signalait.

Chaque ligne **porte aussi le rôle qui valait quand elle a été écrite**, au lieu de laisser le chercher plus tard. Un rôle lu au moment de la requête répond à « que peut faire cette personne maintenant », et c’est la mauvaise question à propos d’un fait du mois de mars.

## Le modèle d’état d’un résultat {/* #the-result-status-model */}

Une énumération, **une seule fonction de transition, un seul auteur**. Aucun rôle client ne peut ajouter, modifier ou supprimer un résultat : chaque changement passe par la fonction, et c’est là que vivent réellement les règles sur qui peut diffuser, et dans quelles disciplines.

C’est ce qui fait le plus de dégâts dans un système de laboratoire quand ce n’est pas fait. Dans l’application que LabFlow remplace, l’état d’un résultat avait **trois auteurs et deux vocabulaires**, dont une mise à jour brute depuis une page, et le champ qui décide si un résultat peut parvenir à un clinicien contenait ce qu’avait écrit le dernier d’entre eux.

### Une rectification est une nouvelle version {/* #an-amendment-is-a-new-version */}

Il n’y a pas d’état `amended`, et il n’y en aura pas.

Un résultat corrigé est une **nouvelle ligne, à la version suivante**, qui pointe vers celle qu’elle remplace. La ligne remplacée **reste diffusée et reste vraie au moment où elle a été diffusée** : c’est la valeur sur laquelle un clinicien a agi, et c’est celle que demande une enquête. Marquer l’ancienne ligne « rectifiée » détruirait exactement cela.

Toute version après la première exige un motif, et la base de données l’impose. Un index unique garantit qu’il y a à tout moment exactement une version courante de chaque analyse demandée.

## Rien n’est supprimé {/* #nothing-is-deleted */}

Une affiliation retirée, un prélèvement rejeté, une analyse retirée du catalogue, une fiche de patient fusionnée et un résultat remplacé existent tous encore. Chacun est cité par quelque chose qu’un laboratoire devra peut-être expliquer un jour, et un enregistrement qui disparaît, c’est un laboratoire qui ne peut pas l’expliquer.

Vous pouvez voir ces règles à l’œuvre dans [la chaîne de traçabilité d’un prélèvement](../user-guide/specimens.md) et dans [un résultat rectifié](../user-guide/result-review-and-release.md).
