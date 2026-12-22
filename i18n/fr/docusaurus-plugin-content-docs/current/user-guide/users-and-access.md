---
sidebar_position: 12
slug: /user-guide/users-and-access
title: Utilisateurs et accès
description: "Gérer l’équipe d’un laboratoire dans LabFlow : dix rôles, le droit de diffuser par discipline, qui peut accorder quoi, le retrait d’un accès et son historique."
keywords:
  - gestion des utilisateurs
  - rôles au laboratoire
  - périmètre de diffusion
  - retirer un accès
  - historique des affiliations
  - inviter un utilisateur
image: /img/labflow-social-card.png
---

# Utilisateurs et accès

**`/users`** énumère les personnes du laboratoire. **`/users/new`** en invite une, **`/users/:userId`** montre une affiliation et **`/users/:userId/edit`** la modifie.

La page est accessible au **propriétaire ou au responsable du laboratoire**. Elle ne figure dans le menu de personne d’autre, car proposer une porte qui répond « interdit » est pire que de ne pas la proposer.

## L’affiliation est la référence {/* #the-membership-is-the-record */}

L’accès d’une personne à un laboratoire **est** sa ligne d’affiliation, qui porte le rôle, le périmètre de diffusion, qui l’a accordé et sa dernière activité.

**Elle n’est jamais supprimée.** L’accès est *retiré* : la ligne reste, si bien que chaque résultat saisi par cette personne nomme toujours une fiche qui existe. Le rétablissement rend à la fois le rôle et le périmètre de diffusion.

L’adresse utilise une référence qu’on peut imprimer (`u-1001`). **Aucun nom, aucune adresse e-mail, aucun matricule ne circule jamais dans une adresse de LabFlow.**

## Les dix rôles {/* #the-ten-roles */}

| Rôle | |
|---|---|
| **Technicien** | À la paillasse. Saisit et vérifie des résultats toute la journée |
| **Technicien principal** | Vérifie le travail des autres et est responsable des règles |
| **Pathologiste** | Signe les cas. Lit le patient, pas la liste de travail |
| **Préleveur** | Loin de la paillasse presque toute la journée. Prélèvement et traçabilité uniquement |
| **Agent d’accueil** | L’accueil. Enregistre les personnes et prend les paiements |
| **Responsable du laboratoire** | Le seul rôle dont la page d’accueil est vraiment un tableau de bord |
| **Responsable qualité** | Audite le laboratoire. Lit tout, ne saisit rien |
| **Agent de facturation** | Ne touche jamais un prélèvement. L’argent et le stock uniquement |
| **Propriétaire du laboratoire** | Détient le laboratoire et sa fiche publique. Un rôle de l’annuaire |
| **Administrateur de la plateforme** | Tous les laboratoires. Le seul rôle qui n’est pas du personnel de laboratoire |

**Quatre d’entre eux peuvent diffuser un résultat** : technicien principal, pathologiste, responsable du laboratoire et responsable qualité.

## Périmètre de diffusion {/* #release-scope */}

À côté du rôle se trouve le **périmètre de diffusion** : les secteurs du laboratoire dans lesquels cette personne peut diffuser. Il utilise les mêmes neuf secteurs que l’assistant de création et la fiche publique.

Un périmètre vide veut dire **saisie uniquement**.

## Qui peut accorder quoi {/* #who-may-grant-what */}

C’est limité, et imposé par le serveur, pas seulement par ce que propose l’écran :

- **`platform_admin` ne s’accorde jamais ici.**
- **`lab_owner` uniquement par un propriétaire du laboratoire.**
- Avec la règle d’invitation « tout utilisateur vérifié », une personne qui n’est ni propriétaire ni responsable ne peut accorder que le **rôle d’invitation par défaut** du laboratoire.

Les mêmes règles s’exécutent dans le navigateur (pour proposer) et dans la fonction du serveur (pour refuser).

## Invitations {/* #invitations */}

Une invitation retrouve ou crée le compte, puis envoie l’e-mail. **Une invitation dont l’e-mail ne part pas est retirée** : il ne reste donc pas d’invitation à moitié faite.

On l’accepte en se connectant avec cette adresse et en choisissant le laboratoire. Il n’y a pas de second écran de confirmation, car la connexion a prouvé l’adresse.

## L’historique de l’affiliation {/* #the-membership-trail */}

Chaque changement s’ajoute à un historique que rien ne peut modifier : `invited` · `accepted` · `signed_in` · `role_changed` · `scope_changed` · `scope_cleared` · `access_withdrawn` · `access_restored`.

Il est écrit par un déclencheur de la base de données : **tout** auteur est donc enregistré, pas seulement ceux qui sont passés par cette page. Aucun rôle client ne peut y ajouter, modifier ou supprimer une ligne.

Les événements d’identité ne sont pas recopiés ici ; ils sont lus dans le dossier de [vérification d’identité](./profile-and-identity.md), à qui ce fait appartient.

L’onglet **Activité** énumère aussi les résultats que la personne a saisis, vérifiés, diffusés ou rectifiés, avec le numéro du prélèvement et jamais la valeur ; ouvrez le résultat pour la lire.

Chacun tient à jour son nom, sa photo et sa pièce d’identité dans [son profil](./profile-and-identity.md), et les réglages valables pour tout le laboratoire sont dans les [paramètres](./settings.md).
