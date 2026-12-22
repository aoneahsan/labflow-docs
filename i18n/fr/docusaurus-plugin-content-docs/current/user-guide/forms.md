---
sidebar_position: 15
slug: /user-guide/forms
sidebar_label: "Formulaires"
title: "Formulaires de demande et versions publiées"
description: "L’éditeur de formulaires de LabFlow : la demande créée à la première ouverture, des versions publiées qui ne changent jamais, et les modifications gardées sur l’appareil."
keywords:
  - éditeur de formulaires
  - formulaire de demande d’analyses
  - versions d’un formulaire
  - versions immuables
image: /img/labflow-social-card.png
---

# Formulaires

**`/forms/builder`** construit un formulaire ; **`/forms/builder/:formId`** en ouvre un en particulier.

*Placez une question, puis déplacez-la avec les flèches du clavier.* Les questions s’ajoutent depuis une palette de types, se rédigent dans le panneau de réglages et se réordonnent au clavier, sans poignée à faire glisser.

## Le formulaire de demande {/* #the-requisition-form */}

Ouvrir l’éditeur pour la première fois crée un formulaire, la **demande d’analyses**, à partir des cinq questions sur le prélèvement prévues dans la maquette approuvée. L’ouvrir à nouveau retrouve ce formulaire et ne crée rien.

Un laboratoire a **une seule demande d’analyses pour commencer**.

## Les versions sont immuables {/* #versions-are-immutable */}

La première version d’un formulaire est **1.0**, et chaque enregistrement publie la **version mineure suivante, en entier**. Rien ne met jamais à jour une version publiée.

La raison est simple à dire et coûteuse à manquer : *les réponses à la version 5.2 répondent pour toujours aux questions de la 5.2*. Si une version publiée pouvait être modifiée, une ancienne réponse se mettrait en silence à répondre à des questions que personne n’a posées.

Les numéros de version sont créés sous le verrou du formulaire : deux enregistrements simultanés ne peuvent donc pas produire le même numéro.

## Les modifications non enregistrées vivent sur votre appareil {/* #unsaved-edits-live-on-your-device */}

Un brouillon est gardé localement jusqu’à l’enregistrement, rattaché au formulaire **et à la version dont il est parti**. Un brouillon commencé sur la 1.1 n’est donc jamais proposé par-dessus une 1.2 publiée ailleurs.

## Ce que l’enregistrement refuse {/* #what-saving-refuses */}

C’est dit avant l’envoi au serveur, pas après :

- un formulaire vide : *le publier mettrait devant les gens un formulaire qui ne leur demande rien et enregistre quand même une réponse*
- une question sans texte
- un choix sans options
- une option vide

Un formulaire vide est un **brouillon** légitime. Il ne peut simplement pas être publié.

## Lire et écrire {/* #reading-and-writing */}

Le navigateur **lit** les formulaires et ne les écrit jamais. Les deux chemins d’écriture sont des fonctions côté serveur, réservées aux propriétaires et aux responsables du laboratoire.

## La liste et les réponses {/* #the-list-and-the-submissions */}

**`/forms`** énumère chaque formulaire avec sa version, le nombre de questions, s’il contient une réponse qui identifie une personne, le nombre de réponses reçues, et s’il est en service ou à l’état de brouillon. Un brouillon n’affiche pas de version. **Créer un formulaire** ouvre l’éditeur.

**`/forms/:formId/submissions`** montre les réponses à une version. *Une réponse appartient à la version affichée au moment où elle a été donnée* : modifier un formulaire en service ne réécrit donc jamais une réponse déjà donnée.

Un formulaire se remplit en général à l’accueil, à côté de la [fiche d’un patient](./patients.md). Ce que note l’appareil d’un préleveur sur le pas de la porte est différent : c’est comparé à la fiche du laboratoire dans les [saisies de terrain](./field-captures.md).
