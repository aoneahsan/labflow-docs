---
sidebar_position: 20
slug: /user-guide/documents-and-workflow
title: Documents, bibliothèque de procédures et règles de travail
description: "La bibliothèque de LabFlow, les documents maîtrisés avec versions et approbation, et l’éditeur de règles, où rien ne peut diffuser un résultat et où le contrôle qualité bloque."
keywords:
  - bibliothèque de documents
  - bibliothèque de procédures
  - document maîtrisé
  - conservation des documents
  - automatisation du travail
  - validation automatique
image: /img/labflow-social-card.png
---

# Documents, bibliothèque de procédures et règles de travail

## La bibliothèque est un seul registre, lu de trois façons {/* #the-library-is-one-register-read-three-ways */}

**`/files`** : tout ce que le laboratoire détient et qui n’est pas un résultat, c’est-à-dire les documents maîtrisés, les demandes scannées et les comptes rendus émis, dans une arborescence utilisable au clavier. **Comptes rendus émis** énumère, mois par mois, chaque compte rendu figé par une personne autorisée à diffuser ; un membre voit ceux qu’il pourrait ouvrir lui-même.

Le même registre de documents maîtrisés est lu aussi par `/compliance/documents`, qui demande si la date de révision d’un document est respectée, et par `/knowledgebase`, qui demande ce qu’il dit. **Les mêmes lignes, des questions différentes** : les trois pages ne se contrediront donc jamais sur les documents qui existent.

Un document en vigueur dont ce produit ne détient pas encore le texte n’affiche **aucune taille**, au lieu d’être omis. Un contenu absent et un document absent sont deux faits différents.

**La durée de conservation est une propriété du document, pas du compte du patient.** Un patient peut demander la suppression de son compte ; le laboratoire a toujours l’obligation légale de garder le compte rendu émis et la trace de ceux qui l’ont lu. Un produit pour qui supprimer veut dire « tout enlever » manque à la seconde obligation en silence.

**Ouvrir un document est une divulgation**, enregistrée avec son auteur. C’est pourquoi l’aperçu ne charge pas tout seul chaque fichier survolé : il produirait un journal d’audit que personne ne pourrait lire.

## La bibliothèque de procédures est en ajout seul, et un brouillon n’est pas en vigueur {/* #the-sop-library-is-append-only-and-a-draft-is-not-in-force */}

**`/knowledgebase`** : les procédures, avec versions et approbation.

Une version est **immuable une fois publiée**. `published_at is null` est toute la définition d’un brouillon, et un document en cours de modification ne change pas celui que les gens suivent.

> Une procédure qui changerait dès que quelqu’un y écrit voudrait dire que le document suivi dépend de qui a un éditeur ouvert.

Il y a **un seul brouillon par document**, règle imposée et non supposée. Deux brouillons de la même version suivante, rédigés par des personnes différentes, c’est ainsi qu’une procédure publiée perd un critère que quelqu’un a écrit et que personne n’a repris.

## Rien dans la palette des règles ne diffuse un résultat {/* #nothing-in-the-workflow-palette-releases-a-result */}

**`/workflow`** : les règles que le laboratoire applique à son propre travail, avec un déclencheur, des conditions et des actions, placés d’un clic et réordonnés avec les flèches.

La palette propose six types d’étape (déclencheur, condition, notifier, signaler pour vérification, attendre, escalader), et **il n’y en a pas de septième**. La validation automatique ne peut que proposer ; une personne qui en a le droit approuve.

> Un éditeur d’automatisations qui proposerait « diffuser le résultat » prévoirait exactement ce qu’un laboratoire réglementé n’a pas le droit de faire, et ce serait l’élément le plus naturel de la liste.

Ce n’est pas imposé en omettant un bouton à l’écran. Le type d’étape de la base elle-même a ces six valeurs et refuse toute autre : une étape de diffusion **ne peut donc être enregistrée** par personne.

**Signaler pour vérification** en est l’équivalent honnête : cela met une décision humaine en file d’attente.

## Le blocage du contrôle qualité est une barrière, pas une règle {/* #the-qc-block-is-a-gate-not-a-rule */}

Il figure dans la liste des règles en vigueur, parce qu’un responsable qualité doit le voir, et il n’a **aucune étape**, parce qu’il ne s’exécute pas ici. Il bloque directement le parcours des résultats.

> On peut manquer une notification, pas une barrière.

En faire une règle ordinaire placerait une protection du patient derrière un bouton de pause dans un écran d’édition.
