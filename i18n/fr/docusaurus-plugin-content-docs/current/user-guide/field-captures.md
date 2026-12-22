---
sidebar_position: 23
slug: /user-guide/field-captures
title: Saisies de terrain et rapprochement
description: "L’écran de rapprochement de LabFlow : un champ manquant et un champ contradictoire sont deux constats, rien ne se règle seul, et choisir ne modifie aucune fiche."
keywords:
  - rapprochement des prélèvements
  - chaîne de traçabilité
  - heure de prélèvement
  - saisie sur appareil mobile
  - intégrité des données cliniques
image: /img/labflow-social-card.png
---

# Saisies de terrain et rapprochement

## Là où deux enregistrements se contredisent {/* #where-two-records-disagree */}

**`/samples/field-captures`** : ce qu’a noté l’appareil du préleveur, face à ce que détient le laboratoire, champ par champ.

Les prélèvements faits hors du laboratoire arrivent avec une fiche remplie sur un appareil mobile. L’essentiel concorde. Cette page est là pour le reste.

## Absent et différent ne sont pas le même constat {/* #absent-and-different-are-not-the-same-finding */}

Un champ que l’appareil n’a jamais saisi est un **manque**. Un champ que les deux côtés ont noté différemment est une **contradiction**, et un seul des deux peut être vrai. Les fondre dans un seul total d’« écarts » cacherait lequel vous avez sous les yeux, alors qu’ils appellent des actions opposées.

Il y a donc trois verdicts, et jamais deux : concorde, diffère, présent d’un seul côté.

Le jeûne est le cas le plus clair. Le laboratoire n’a aucun moyen de savoir après coup si quelqu’un avait mangé : son côté de cette ligne est donc vide par nature, et le téléphone pose la question une seule fois, sur le pas de la porte, avant de remplir le tube. Si personne n’a demandé, l’appareil le dit : **« non demandé » n’est pas « non »**, et noter un Non jamais obtenu reviendrait à inscrire un fait clinique au dossier sur la foi d’une valeur par défaut.

## Rien ne se règle tout seul {/* #nothing-resolves-itself */}

Il n’y a ni « tout accepter », ni dernier écrit gagnant, ni préférence automatique pour la version du laboratoire.

Chaque écart, c’est une personne qui choisit quel enregistrement est vrai et dont le choix est noté. L’heure de prélèvement, le préleveur et l’état de jeûne sont tous des données cliniques, et une fusion que personne n’a signée est une donnée clinique dont personne ne répond.

## Pourquoi vingt-sept minutes comptent {/* #why-twenty-seven-minutes-matters */}

L’heure de prélèvement détermine chaque délai de stabilité et chaque contrôle delta. Vingt-sept minutes peuvent faire la différence entre un potassium sérique dans son délai et un autre qui en est sorti, et le contrôle delta du résultat suivant se fait sur un intervalle calculé à partir de ce champ.

Ce n’est pas un problème de mise en forme, et il n’est jamais réglé en prenant automatiquement la valeur la plus tardive.

## Décider ne change rien, sauf la réponse {/* #deciding-changes-nothing-except-the-answer */}

Choisir un côté enregistre une **décision**. Cela ne modifie aucun des deux enregistrements.

Le récit de l’appareil reste exactement tel que l’appareil l’a écrit. La chaîne de traçabilité du laboratoire reste en ajout seul, comme elle le doit : quand un résultat est contesté, on ne demande pas « où est-il » mais « par où est-il passé, et qui l’a eu ». Ce qui change, c’est que la valeur retenue a maintenant une réponse, avec un nom en face, et c’est elle que lisent les délais de stabilité et les contrôles delta du laboratoire.

Changer d’avis remplace la décision au lieu d’en ajouter une seconde. Deux lignes contradictoires ne permettraient plus à personne de dire ce qui a été décidé.

La plupart de ces enregistrements commencent par une [visite à domicile](./home-collection.md), et l’autre côté de la comparaison est la [fiche du prélèvement](./specimens.md). Les questions que vous voulez poser à chaque fois ont mieux leur place dans [un formulaire](./forms.md).
