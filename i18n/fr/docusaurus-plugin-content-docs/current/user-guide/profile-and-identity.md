---
sidebar_position: 13
slug: /user-guide/profile-and-identity
title: Votre profil et la vérification d’identité
description: "Votre profil LabFlow et la vérification d’identité : ce qui est à vous et non au laboratoire, ce que chacun vérifie, et pourquoi personne n’ouvre le document ici."
keywords:
  - vérification d’identité
  - profil
  - pièce d’identité
  - envoi confidentiel
  - vérification par le laboratoire
image: /img/labflow-social-card.png
---

# Votre profil et la vérification d’identité

## Votre profil {/* #your-profile */}

**`/profile`** contient ce qui est à **vous**, et non à un laboratoire : le prénom, le nom de famille et un numéro de téléphone direct. Votre nom affiché est construit à partir des deux noms par le même enregistrement.

Votre adresse e-mail appartient au compte lui-même et se change dans le compte, pas ici.

Tout ce qui relève d’un laboratoire (votre rôle, votre périmètre de diffusion, votre fonction) est propre à chaque laboratoire et se trouve dans l’affiliation. Voyez [utilisateurs et accès](./users-and-access.md).

## Vérification d’identité {/* #identity-verification */}

**`/profile/verification`**.

**Chaque laboratoire vérifie de son côté.** Il existe un dossier de vérification par personne et **par laboratoire**, car un laboratoire qui s’est assuré de votre identité ne l’a pas fait pour le compte d’un autre. Un nouvel envoi relance l’examen sur le même dossier au lieu d’en ouvrir un second.

### Ce qui est vérifié {/* #what-is-checked */}

Exactement trois choses, et elles sont mécaniques :

1. Le fichier est d’un **type accepté** (JPEG, PNG ou PDF), déterminé par son contenu et non par son nom.
2. Il respecte la **taille maximale** (5 Mo).
3. **Le fichier s’est ouvert**, et une image mesure au moins 1000 × 640.

:::info[Ni lecture automatique ni rapprochement de noms]
LabFlow ne lit pas le document, n’en extrait ni nom ni date, et ne compare ni l’un ni l’autre à votre profil. Affirmer le contraire décrirait une vérification qui n’a pas lieu.
:::

### Personne ne consulte le document ici {/* #nobody-views-the-document-here */}

Un document envoyé est stocké comme **objet privé**, et son identifiant de stockage **ne peut pas du tout être lu par le navigateur** : ni le vôtre, ni celui de personne. La page promet qu’il n’y a pas de consultation ici, ni pour vous ni pour quelqu’un d’autre, et c’est le modèle d’autorisations qui rend cela vrai, pas une consigne que personne ne peut vérifier.

Un examinateur de l’équipe LabFlow ouvre le document côté serveur, et cette ouverture est enregistrée : voyez [la file d’examen](./platform-administration.md#the-review-queue).

Votre rôle ne se règle pas ici. Un responsable vous le donne dans [utilisateurs et accès](./users-and-access.md), et [les messages que vous recevez](./email-notifications.md) en dépendent.
