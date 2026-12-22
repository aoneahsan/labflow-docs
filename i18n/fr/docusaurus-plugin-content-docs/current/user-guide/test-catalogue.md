---
sidebar_position: 3
slug: /user-guide/test-catalogue
sidebar_label: "Catalogue des analyses"
title: "Catalogue des analyses : codes LOINC et prélèvements"
description: "Le catalogue des analyses de LabFlow : codes LOINC, prélèvement et récipient, unités et précision, secteur et automate, valeurs critiques, et retrait d’une analyse."
keywords:
  - catalogue des analyses
  - code LOINC
  - répertoire d’analyses de laboratoire
  - conditions de prélèvement
  - valeur critique
image: /img/labflow-social-card.png
---

# Catalogue des analyses

**`/tests`** est le catalogue : *ce que propose ce laboratoire, et le temps que prend chaque analyse*. **`/tests/new`** en ajoute une, **`/tests/:testId`** la montre et **`/tests/:testId/edit`** la modifie.

Les demandes renvoient au catalogue, pas à du texte libre. C’est ce qui permet de reconnaître ailleurs une hémoglobine demandée ici, et c’est ce qui fait d’un bilan autre chose qu’une liste de mots.

:::info[Le catalogue est le vôtre]
LabFlow n’est livré avec **aucune liste nationale d’analyses préchargée**. En livrer une reviendrait à livrer par défaut les décisions cliniques de quelqu’un d’autre.
:::

## Ce que contient une fiche du catalogue {/* #what-a-catalogue-entry-carries */}

| Champ | Remarques |
|---|---|
| **Nom** | Ce qui figure sur une liste de travail et un compte rendu |
| **Code** | Court, en majuscules, unique dans ce catalogue |
| **Code LOINC** | Format `NNNNN-N`. Le chiffre de contrôle en fait partie |
| **Secteur** | La paillasse qui en est responsable |
| **Instrument** | Là où elle passe réellement. Deux automates peuvent suivre la même méthode : l’intervalle suit la méthode, le contrôle qualité suit l’automate |
| **Méthode** | Enregistrée sur chaque résultat, car un intervalle dépend de la méthode autant que du patient |
| **Récipient** | Le type de tube et la couleur du bouchon, tels que les voit le préleveur |
| **Conservation** | Comment le prélèvement doit être gardé |
| **Unité** | Voyez l’avertissement ci-dessous |
| **Précision rendue** | La précision rendue, pas celle de l’automate. Rendre plus de chiffres que la méthode n’en permet invente une certitude |
| **Valeur critique** | Une valeur pour laquelle un retard fait du tort. Elle est signalée à un clinicien nommé et **retient la diffusion jusqu’à l’accusé de réception** |
| **Délai de rendu** | Déduit du temps de transport médian mesuré sur ce site |
| **Notes** | Texte mis en forme, affiché sur la ligne du catalogue et sur l’écran de demande |

:::danger[Changer une unité n’est pas une conversion]
**Changer une unité plus tard ne convertit pas les résultats diffusés, cela change ce que signifie le suivant.** Un changement d’unité est normalement une nouvelle définition d’analyse, pas une modification.
:::

## Laisser la valeur critique vide {/* #leaving-the-critical-value-blank */}

Vide veut dire que **cette analyse n’est jamais escaladée**. C’est une décision, pas une valeur par défaut, et elle mérite d’être prise exprès.

## Trois états, et pourquoi rien n’est supprimé {/* #three-states-and-why-nothing-is-deleted */}

| État | Peut être demandée | Remarques |
|---|---|---|
| **Prévue** | Non | Définie et pas encore proposée |
| **Active** | Oui | En service |
| **Retirée** | Non | **Pas supprimée** : d’anciens résultats y renvoient |

Une analyse retirée ne se modifie pas. Sa définition doit continuer à signifier ce qu’elle signifiait quand un résultat a été produit avec elle.

Les analyses vendues ensemble sont groupées dans les [bilans et intervalles de référence](./panels-and-reference-ranges.md). Le prix auquel une analyse est facturée relève de la [facturation](./billing.md), et l’automate sur lequel elle passe figure dans le [registre du matériel](./inventory-and-equipment.md).
