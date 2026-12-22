---
sidebar_position: 1
slug: /getting-started/quick-start
title: Créer un compte
description: "Entrer dans LabFlow : la connexion Google sans mot de passe, le choix du laboratoire où vous travaillez, et ce que vous voyez sans laboratoire associé."
keywords:
  - connexion à LabFlow
  - compte LabFlow
  - connexion avec Google
  - affiliation à un laboratoire
  - premiers pas avec LabFlow
image: /img/labflow-social-card.png
---

# Créer un compte

LabFlow fonctionne dans un navigateur sur **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)** ; de cette façon, il n’y a rien à installer. La même application est aussi [disponible sur Google Play pour Android](./android-app.md).

## Il n’y a pas de mot de passe {/* #there-is-no-password */}

**LabFlow ne détient aucun mot de passe à lui.** La connexion se fait avec un compte Google, par Supabase, et rien d’autre. Votre laboratoire a associé une adresse Google précise à votre fiche d’utilisateur, et cette adresse est votre clé.

Quatre conséquences, toutes voulues :

1. **Un mot de passe que LabFlow ne reçoit jamais est un mot de passe qu’il ne peut pas laisser fuiter.** Il n’y a ni table d’identifiants, ni jeton de réinitialisation, ni migration d’empreintes de mots de passe.
2. **Retirer un accès est une seule action, à un seul endroit, et elle est immédiate.** Un laboratoire retire quelqu’un dans `/users` et la porte se ferme : pas de rotation, pas d’identifiant partagé à la paillasse, pas de compte resté actif parce que personne n’y a pensé.
3. **La validation en deux étapes est celle de Google, et elle s’applique déjà.** Ce que votre organisation exige du compte (une clé de sécurité, une confirmation sur un téléphone géré) est imposé avant d’arriver à LabFlow, sans que LabFlow en réalise quoi que ce soit.
4. **C’est un point de dépendance unique, et le coût est réel.** Un laboratoire dont le personnel n’a pas de compte Google ne peut pas utiliser LabFlow, et une panne chez Google est une panne à la porte d’entrée.

## Deux étapes : le compte, puis le laboratoire {/* #two-steps-the-account-then-the-laboratory */}

La connexion dans `/login` comporte deux étapes.

**Étape 1 : votre compte.** Continuez avec Google. LabFlow demande votre nom, votre adresse e-mail et votre photo de profil. Rien d’autre.

**Étape 2 : le laboratoire.** Un même compte Google peut avoir une affiliation dans plusieurs laboratoires : vous choisissez donc celui où vous travaillez. **Il n’y a pas de choix par défaut**, car se tromper montrerait les données d’un laboratoire à quelqu’un qui travaille dans un autre. Votre rôle, et tout ce que vous pouvez voir, découle du laboratoire choisi.

Cette connexion est enregistrée comme un événement, avec votre rôle **inscrit sur la ligne** au lieu d’être recherché plus tard. Un rôle lu au moment de la consultation répond à « que peut faire cette personne maintenant », ce qui est la mauvaise question à propos d’un fait survenu en mars.

## S’inscrire {/* #registering */}

`/register` est la même étape Google pour quelqu’un qui n’a encore jamais utilisé LabFlow. Elle recueille d’abord un peu de contexte (votre nom, votre ville, votre fonction) et le transmet, si bien que l’assistant de configuration arrive prérempli et non vide.

Après l’inscription, vous arrivez sur `/onboarding`. Voyez [créer un laboratoire ou en rejoindre un](./create-or-join-a-laboratory.md).

## Quand le compte fonctionne mais que LabFlow dit que vous n’avez pas accès {/* #when-the-account-works-but-labflow-says-you-have-no-access */}

Ce n’est pas un échec d’authentification. Cela signifie que le compte utilisé ne figure dans la liste d’utilisateurs d’aucun laboratoire : le plus souvent une adresse personnelle à la place de l’adresse professionnelle, ou une fiche qui n’a pas encore été créée.

**Seul le laboratoire peut y remédier**, et seulement un `lab_manager` ou un `lab_owner` de ce laboratoire. Personne chez LabFlow ne peut accorder l’accès aux données d’un laboratoire à sa place ; c’est la séparation qui fonctionne, pas une limite de l’assistance. La page `/forgot-password` couvre les trois formes que cela prend : vous n’arrivez pas à entrer dans le compte Google, vous ne savez plus quel compte vous avez utilisé, ou le compte est bon mais n’a pas d’affiliation.

## Accepter une invitation {/* #accepting-an-invitation */}

Pour un lien d’invitation de patient ou de clinicien, connectez-vous avec l’adresse Google à laquelle l’invitation a été envoyée. LabFlow accepte l’invitation après la connexion et ouvre le portail correspondant ; il n’y a pas de laboratoire à choisir par ce chemin. Le personnel, qui choisit un laboratoire, suit les deux étapes ci-dessus.

## Quand un laboratoire a retiré votre accès {/* #when-a-laboratory-has-withdrawn-your-access */}

Votre compte n’a aucun problème. Il s’est connecté correctement et vos autres affiliations ne changent pas ; quelqu’un, dans ce laboratoire, vous a retiré de sa liste d’utilisateurs, ce qui ferme cette seule porte et ne touche à rien d’autre. Seul ce laboratoire peut rétablir l’accès.

L’accès est **retiré, jamais supprimé** : chaque résultat que vous avez saisi désigne toujours une fiche qui existe. Le rétablissement vous rend à la fois votre rôle et votre périmètre de diffusion.

## Quand un laboratoire est suspendu, ou que LabFlow est en maintenance {/* #when-a-laboratory-is-suspended-or-labflow-is-under-maintenance */}

Un laboratoire que l’équipe LabFlow a suspendu figure toujours à la connexion, mais on ne peut pas y entrer : *« LabFlow a suspendu ce laboratoire ; rien n’y est supprimé, et la personne à contacter est son propriétaire. »*

Tant que le mode maintenance est activé, tout le monde sauf les administrateurs de la plateforme voit l’écran de maintenance dans `/maintenance`, avec la raison et, si elle est donnée, l’heure de retour prévue.

**Suite :** [Créer un laboratoire ou en rejoindre un →](./create-or-join-a-laboratory.md)
