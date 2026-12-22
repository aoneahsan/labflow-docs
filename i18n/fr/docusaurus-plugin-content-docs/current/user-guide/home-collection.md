---
sidebar_position: 22
slug: /user-guide/home-collection
title: Visites à domicile, tournées et téléphone
description: "Le prélèvement à domicile dans LabFlow : une visite infructueuse n’est pas une visite annulée, l’adresse reste sur un seul appareil, et l’écran fonctionne sans réseau."
keywords:
  - prise de sang à domicile
  - prélèvement mobile
  - optimisation des tournées
  - saisie hors ligne
  - confidentialité de l’adresse du patient
image: /img/labflow-social-card.png
---

# Visites à domicile, tournées et téléphone

## Infructueuse ne veut pas dire annulée {/* #unsuccessful-is-not-cancelled */}

**`/home-collection`** : toutes les visites, et l’étape où en est chacune.

Une visite **annulée** l’a été avant que quiconque ne se déplace. Une visite **infructueuse** signifie qu’un préleveur est venu et reparti sans prélèvement : personne à la maison, un refus, ou une ponction qui a échoué. Le remède est une nouvelle visite, et quelqu’un doit l’organiser. Fondre les deux dans « non faite » fait perdre le seul fait qui entraîne du travail.

Il y a neuf états dans un seul vocabulaire, et le portail patient affiche des mots plus simples sur les mêmes valeurs, au lieu de tenir un second modèle qui finirait par s’en écarter.

## L’adresse est sur un seul appareil, et nulle part ailleurs {/* #the-address-is-on-one-device-and-nowhere-else */}

C’est la seule donnée directement identifiante que LabFlow détient sur l’endroit où vit quelqu’un, et elle est traitée en conséquence.

Elle est enregistrée sur la **visite**, jamais sur la fiche du patient. Elle n’apparaît jamais dans une liste, jamais dans une adresse web, ni sur la page de la visite elle-même : un responsable qui parcourt une liste de travail n’en a pas besoin, et chaque surface qui la montre est un endroit de plus d’où elle peut fuiter.

La seule façon de la lire est le téléphone du préleveur **affecté à cette visite**, et seulement pendant que la visite est réellement en cours. Pas son collègue de l’autre équipe. Pas le responsable, qui voit tout le reste de la réservation. **Chaque lecture réussie est enregistrée** : un responsable voit donc *que* l’adresse a été lue, et combien de fois, sans jamais voir la ligne elle-même.

## La page des tournées montre à quelle distance, jamais où {/* #the-routes-page-shows-how-far-never-where */}

**`/home-collection/routes`** : les tournées du jour sous forme de liste d’arrêts ordonnée, avec un schéma à côté.

La liste fait foi ; le schéma illustre. Il montre la forme d’une tournée (combien d’arrêts, lesquels sont faits, dans quel ordre), et si les deux se contredisent un jour, c’est la liste qui a raison.

**Ce n’est volontairement pas une carte des domiciles.** Un repère sur une rue est une adresse sous une autre forme, et cette page est celle d’un responsable. Les distances et les temps de trajet affichés sont mesurés par l’appareil du préleveur, qui détient déjà légitimement les adresses ; le responsable reçoit les chiffres sans les lieux.

## L’optimiseur propose ; une personne accepte {/* #the-optimiser-proposes-a-person-accepts */}

Il ne peut pas voir que le patient de 10 h est en dialyse à 11 h. Un changement d’ordre qui fait gagner neuf minutes est donc une suggestion, avec son raisonnement affiché, et jamais un changement qui tombe sur la matinée de quelqu’un pendant qu’il conduit.

Quand il n’y a rien qui vaille d’être proposé, les boutons **disparaissent** au lieu d’être grisés. Un « Accepter le nouvel ordre » désactivé laisserait croire qu’une proposition existe. Le refus d’une suggestion est enregistré aussi : la suggestion reste visible, car la raison de la refuser ne vaudra peut-être plus demain.

## Le téléphone fonctionne sans réseau {/* #the-phone-works-with-no-signal */}

**`/home-collection/mobile-capture`** : un arrêt à la fois, d’une seule main, conçu pour 320 à 390 pixels et non pour un ordinateur. C’est le seul écran de LabFlow construit ainsi, et c’est pourquoi les actions sont des boutons pleine largeur, en bas, à portée du pouce.

**Hors ligne est l’état normal, pas l’état d’erreur.** Un préleveur dans une cage d’escalier n’a pas de réseau et travaille quand même. Chaque appui est d’abord écrit sur l’appareil, puis synchronisé : le bandeau annonce donc une *file d’attente* et non un échec, et rien n’est désactivé à l’écran parce que le réseau est tombé.

Chaque événement en attente porte **l’heure à laquelle il a vraiment eu lieu**, pas celle de l’envoi : un arrêt noté à 08:41 et synchronisé à 09:20 figure au dossier à 08:41. Appuyer deux fois sur le même bouton enregistre un seul événement, et une synchronisation interrompue puis relancée n’écrit rien de plus.

La file est visible, volontairement. C’est ce qui sépare la confiance dans l’appareil du travail refait en fin de tournée parce que personne ne savait si les trois derniers arrêts étaient enregistrés.

Ce que le préleveur note sur le téléphone est décrit dans les [saisies de terrain](./field-captures.md), et l’application elle-même sur [la page Android](../getting-started/android-app.md). Le tube rejoint ensuite les autres à [l’enregistrement](./accessioning.md).
