---
sidebar_position: 8
slug: /user-guide/labels
title: Étiquettes et codes-barres
description: "L’éditeur d’étiquettes et la file d’impression de LabFlow : modèles par laboratoire et format, pourquoi une impression est conservée, et le générateur Code 128."
keywords:
  - étiquette de prélèvement
  - modèle d’étiquette
  - file d’impression
  - Code 128
  - générateur de codes-barres
  - marge blanche
image: /img/labflow-social-card.png
---

# Étiquettes et codes-barres

## L’éditeur d’étiquettes {/* #the-label-designer */}

**`/labels`** : *ce qui s’imprime sur un tube, et exactement où*.

> L’étiquette est la dernière chose entre un tube et le mauvais résultat.

Un **modèle** est enregistré pour ce laboratoire, dans un format donné, en millimètres. C’est ainsi que deux tubes imprimés à un mois d’écart tombent au même endroit sur le même rouleau, et que la paillasse lit une position au lieu de chercher un champ.

**Enregistrer un modèle ne change rien à ce qui est déjà en file.** Une impression garde le modèle avec lequel elle a été mise en file.

## La file d’impression {/* #the-print-queue */}

L’enregistrement dit à la personne qui tient le portoir que les étiquettes sont en file. La file est l’endroit où elles attendent, et c’est ce qui rend cette phrase vraie et non optimiste : le tube reçoit son numéro à l’accueil en une seule transaction, et l’étiquette s’imprime en lot une minute plus tard, sans que personne n’attende devant une imprimante avec un prélèvement à la main.

Deux de ses règles sont voulues :

- **Une impression faite est conservée, grisée et non sélectionnable, au lieu d’être retirée.** *« Cette étiquette a-t-elle un jour été produite ? »* est une question sur un tube qui voyage peut-être encore.
- **Une réimpression est une nouvelle impression, jamais la relance de l’ancienne.** La première étiquette existe quelque part, peut-être sur un tube, peut-être par terre. Une file qui la réémettrait en silence ne pourrait pas dire combien d’étiquettes ont été produites pour ce numéro, ni quand, et c’est la seule question que l’on pose quand deux tubes se présentent avec le même.

## Le générateur de codes-barres {/* #the-barcode-generator */}

**`/tools/barcode-generator`** : *un vrai symbole Code 128, pas une image de symbole*.

Il dit aussi ce qui fait échouer un code-barres imprimé, car ce sont ces défauts qui arrivent jusqu’à une paillasse :

| Défaut | Pourquoi |
|---|---|
| **Pas de marge blanche** | Un symbole collé à un bord ou à un autre élément ne se lit pas. L’espace blanc autour des barres est indispensable, il n’est pas décoratif |
| **Pas de ligne lisible par une personne** | Les lecteurs tombent en panne et les étiquettes bavent. Un prélèvement dont le code-barres ne se lit pas et dont la valeur n’est pas imprimée dessous doit être retracé à la main |
| **Imprimé trop petit** | En dessous de la résolution du lecteur, les barres se confondent |
| **Étiré hors proportions** | Le rapport entre barres et espaces est le codage lui-même ; le déformer le détruit |

Les étiquettes s’impriment pour un tube passé par [l’enregistrement](./accessioning.md) et portent le numéro que sa [fiche](./specimens.md) garde pour toujours.
