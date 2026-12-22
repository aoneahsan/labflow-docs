---
sidebar_position: 18
slug: /user-guide/quality-control
title: Contrôle qualité
description: "Le contrôle qualité dans LabFlow : cartes de Levey-Jennings sur la moyenne et l’écart-type du matériau, règles de Westgard qui bloquent, et quatre outils en SQL."
keywords:
  - contrôle qualité
  - Levey-Jennings
  - règles de Westgard
  - matériau de contrôle
  - délai de rendu
  - six sigma
image: /img/labflow-social-card.png
---

# Contrôle qualité

## La carte est tracée sur les statistiques du matériau lui-même {/* #the-chart-is-drawn-against-the-materials-own-statistics */}

**`/quality-control`** : les séries de contrôle, sur un graphique.

Un matériau de contrôle porte une **moyenne et un écart-type enregistrés**, établis sur au moins vingt séries, avec le nombre de séries qui a servi. La carte est tracée par rapport à **ceux-là**, jamais par rapport aux statistiques des points affichés.

> Une carte ajustée sur ses propres données ne peut pas détecter une dérive.

**`/quality-control/materials`** est l’endroit où se trouvent ces chiffres, avec la date de péremption de chaque lot. On peut filtrer les lots qui expirent dans les quatre-vingt-dix jours, et c’est précisément le contrôle que la page décrivait déjà quand elle était vide.

## Une violation de Westgard bloque ; elle ne prévient pas {/* #a-westgard-violation-blocks-it-does-not-notify */}

Quand une série enfreint une règle, son état de contrôle devient `out_of_control`, et **le contrôle avant diffusion refuse**. Ce n’est pas un message que quelqu’un lira peut-être.

> On peut manquer une notification, pas une barrière.

Une série qui n’a pas été évaluée est `not_run`, et cela ne bloque **pas** : l’absence de contrôle n’est pas le même fait qu’un contrôle échoué, et les traiter de la même façon arrêterait un laboratoire qui n’a simplement pas encore passé ses contrôles.

## Les quatre outils de qualité {/* #the-four-quality-tools */}

**`/quality/tat-optimizer`**, **`/quality/six-sigma`**, **`/quality/inventory-forecast`** et **`/quality/csat`** sont un seul écran à quatre contenus, accessibles par des onglets.

Chaque chiffre y est un **calcul sur des données réelles, fait en SQL**. Il n’y a pas de modèle, et rien n’y est présenté comme de l’IA : une telle affirmation serait fausse et, en plus, ferait échouer l’examen d’une boutique d’applications.

La satisfaction est la seule qui ait eu besoin d’une source créée pour elle : un laboratoire envoie un lien, la personne répond sur une page qui ne connecte personne et ne révèle rien d’un passage au laboratoire, et l’outil publie des nombres et une moyenne. **Les commentaires sont lus, jamais notés.**

Une série échouée se ressent sur deux autres pages : [vérification et diffusion des résultats](./result-review-and-release.md), où les résultats attendent, et le [registre du matériel](./inventory-and-equipment.md), où un automate défaillant est mis hors service. Pour les règles elles-mêmes, lisez [les règles de Westgard expliquées](/blog/westgard-rules-explained).
