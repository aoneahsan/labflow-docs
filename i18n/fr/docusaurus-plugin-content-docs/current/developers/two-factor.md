---
sidebar_position: 7
slug: /developers/two-factor/
sidebar_label: "Deux facteurs"
title: "Connexion à deux facteurs et codes de récupération"
description: "Les deux facteurs dans LabFlow : un code après la connexion, dix codes de récupération, un navigateur mémorisé pendant sept jours, et qui doit toujours saisir un code."
keywords:
  - api labflow
  - api de laboratoire
image: /img/labflow-social-card.png
---

# Deux facteurs

**Un code à six chiffres, donné par une application d’authentification, après votre connexion.** Le personnel l’active dans **Paramètres → Sécurité** ; les patients dans **Connexion et applications**.

## Codes de récupération {/* #recovery-codes */}

Après un code récent, LabFlow crée dix codes de récupération et les affiche une seule fois. Chacun vous connecte une fois sans votre téléphone. En utiliser un vous envoie un e-mail.

## Mémoriser ce navigateur {/* #remember-this-browser */}

Sur l’écran du code, vous pouvez cocher **Mémoriser ce navigateur pendant 7 jours** ; la case est vide tant que vous ne la cochez pas. Un navigateur mémorisé ne suffit jamais pour signer un compte rendu, revoir une clé ou ouvrir une page d’administration.

## Qui doit saisir un code {/* #who-must-enter-a-code */}

- **Les administrateurs de la plateforme** : à chaque session, avant toute page d’administration.
- **Les propriétaires et les responsables de laboratoire** : de nouveau sur les pages d’administration du laboratoire.
- **Toute personne qui signe un compte rendu** : un code récent pour chaque signature (21 CFR Part 11).

## Vous avez perdu votre téléphone et vos codes ? {/* #lost-your-phone-and-your-codes */}

Contactez l’assistance de votre laboratoire ou celle de LabFlow. Après deux vérifications indépendantes, l’assistance désactive les deux facteurs, donne une référence de dossier, et LabFlow vous envoie un e-mail.
