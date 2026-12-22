---
sidebar_position: 17
slug: /user-guide/inventory-and-equipment
title: Stock et matériel
description: "Les registres de stock et d’automates de LabFlow : aucune quantité stockée, l’état d’un automate lu dans son historique, et l’effet d’un lot périmé sur la diffusion."
keywords:
  - stock du laboratoire
  - lot de réactif
  - quantité en stock
  - état d’un automate
  - étalonnage
  - entretien préventif
image: /img/labflow-social-card.png
---

# Stock et matériel

## Il n’y a pas de colonne `expired` {/* #there-is-no-expired-column */}

**`/inventory`** : les lots de réactifs et de contrôles, avec ce qu’il reste de chacun.

La péremption est **une comparaison entre une date et aujourd’hui** : elle se demande donc, elle ne se stocke pas. Une colonne serait une seconde réponse à une question que la date règle déjà, et elle serait fausse chaque jour où personne n’aurait lancé la tâche qui la met à jour.

**La quantité en stock est faite de même** : un `SUM` sur une suite de mouvements en ajout seul, calculé et stocké nulle part. Entrées, sorties et ajustements s’ajoutent ; la quantité est leur total.

> Une quantité stockée plus une suite de mouvements, ce sont deux auteurs pour un seul nombre, et ils se contredisent la première fois que l’un des deux échoue à mi-chemin.

## Un lot périmé ne peut pas établir la maîtrise {/* #an-expired-lot-cannot-establish-control */}

C’est une affirmation sur la sécurité du patient, pas sur le rangement. Un contrôle qualité passé avec un lot périmé n’établit pas qu’un automate est maîtrisé : **les résultats produits avec ce lot ne peuvent donc pas être diffusés**, et le contrôle avant diffusion l’impose au lieu de compter sur la page pour le dire.

## L’état d’un automate se déduit, il ne se saisit pas {/* #an-analysers-status-is-a-fold-not-a-field */}

**`/equipment`** : le registre des automates.

L’état est **déduit de l’historique d’entretien** et écrit par une seule fonction, au moyen d’un déclencheur. Personne ne le fixe directement, et aucun rôle client ne le peut :

- `calibration_verified` remet un automate en service ;
- `taken_out_of_service` l’en retire ;
- `preventive_service` ne change rien : un automate entretenu n’est pas pour autant un automate vérifié.

Ce dernier cas est le plus intéressant, et c’est à cause de lui que cette valeur est un **cache avec des règles** et non une simple déduction : la réponse dépend de l’*ordre* des événements, et on filtre dessus. Elle est donc stockée, mais uniquement par ce calcul, jamais par un appelant.

> Un cache mérite sa place quand la valeur a des règles, pas simplement quand elle se déduit.

## Un automate hors service ne peut pas non plus établir la maîtrise {/* #an-out-of-service-analyser-cannot-establish-control-either */}

La même règle que pour le lot périmé, pour la même raison, imposée au même endroit : les résultats produits sur un automate hors service ne peuvent pas être diffusés.

Un automate de ce registre est celui auquel se rattache une [série de contrôle](./quality-control.md) et celui que nomme une analyse dans le [catalogue](./test-catalogue.md).
