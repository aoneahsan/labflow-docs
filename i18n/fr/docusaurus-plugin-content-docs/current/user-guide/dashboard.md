---
sidebar_position: 11
slug: /user-guide/dashboard
sidebar_label: "Tableau de bord"
title: "Tableau de bord : ce qui attend et ce qui est en retard"
description: "Le tableau de bord de LabFlow : ce qui attend, ce qui est en retard, chaque chiffre calculé dans la base, et une case sans chiffre plutôt qu’un chiffre deviné."
keywords:
  - tableau de bord du laboratoire
  - délai de rendu
  - médiane de la réception au résultat
  - critiques sans accusé de réception
  - activité du laboratoire
image: /img/labflow-social-card.png
---

# Tableau de bord

**`/dashboard`** : *ce qui attend, et ce qui est en retard*.

Tout ce que montre la page concerne **un seul laboratoire et une seule journée**.

## Ce qu’il montre {/* #what-it-shows */}

| Case | Ce qu’elle dit |
|---|---|
| **Prélèvements reçus aujourd’hui** | Combien de travail est arrivé |
| **Critiques sans accusé de réception** | Ce qui attend une personne |
| **Médiane de la réception au résultat** | Le temps que met réellement le laboratoire |
| **De la réception au résultat, par jour** | Le même chiffre dans le temps |
| **Charge par secteur** | Où se trouve le travail |
| **Résultats non diffusés les plus anciens** | Ce qui attend depuis le plus longtemps, avec un lien direct vers la vérification |

## Chaque chiffre est calculé dans la base de données {/* #every-figure-is-computed-in-the-database */}

Aucun nombre de cette page n’est calculé dans le navigateur. Chacun est une requête bornée et limitée au laboratoire, et c’est pourquoi les cases, les barres par secteur, le tableau et le graphique ne peuvent pas se contredire.

## Un chiffre qu’elle ne peut pas calculer, elle le dit {/* #a-figure-it-cannot-compute-says-so */}

**La case de la médiane refuse un nombre qu’elle ne peut pas produire**, et *« non mesuré »* est une question à part, jamais déduite d’un graphique vide. *« Aucune diffusion cette semaine »* et *« pas assez d’historique pour une médiane »* sont deux affirmations différentes, et montrer l’une quand c’est l’autre qui est vraie, voilà comment un tableau de bord trompe en silence.

Cette règle a une origine précise : l’application que LabFlow remplace produisait ce chiffre avec une fonction aléatoire, derrière une erreur d’autorisation passée sous silence, et le résultat était impossible à distinguer d’un vrai.

Pour la même raison, il n’y a **pas de case de chiffre d’affaires** (un total en argent est le nombre qu’on demande le plus souvent à un tableau de bord d’inventer, et ce qui est dû se trouve dans la [facturation](./billing.md), recalculé à chaque demande), et **rien ici ne fait de prévision**. Là où il y a un calcul, il est présenté comme un calcul.

## Critiques sans accusé de réception {/* #unacknowledged-criticals */}

Les nouveaux apparaissent dès qu’ils sont signalés, et **ils sont escaladés, que cette page soit ouverte ou non**. Le tableau de bord rend compte de la file ; il n’en est pas le mécanisme.

Pour des chiffres sur une période plus longue qu’aujourd’hui, ouvrez [rapports et analyses](./analytics.md). Un nombre qui paraît faux est en général une file d’attente : commencez par [la file de diffusion](./result-review-and-release.md) ou les [prélèvements en transit](./specimens.md).
