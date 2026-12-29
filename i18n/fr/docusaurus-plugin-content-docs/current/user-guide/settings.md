---
sidebar_position: 14
slug: /user-guide/settings
sidebar_label: "Paramètres"
title: "Paramètres : espace de travail, sécurité et numéros"
description: "Les paramètres de LabFlow pour l’espace de travail, vous-même, la sécurité et l’organisation : e-mails, déconnexion automatique, règles, deux facteurs."
keywords:
  - paramètres de LabFlow
  - paramètres du laboratoire
  - double authentification
  - attribution des numéros de dossier
  - déconnexion automatique
image: /img/labflow-social-card.png
---

# Paramètres

**`/settings`** est la section générale ; toutes les autres sont sous `/settings/<section>`, et la sécurité a ses propres sous-sections sous `/settings/security/<subsection>`.

Les paramètres sont **un seul modèle et un seul formulaire**, réglé pour chaque section, au lieu d’une page faite à la main par sujet. Le menu latéral, le menu mobile et la table des adresses viennent tous du même registre : un lien ne peut donc pas exister dans l’un et manquer dans les autres.

## Les sections {/* #the-sections */}

| Groupe | Sections |
|---|---|
| **Espace de travail** | Général · Laboratoire · Règles de validation |
| **Vous** | Notifications · Affichage · Clavier · Applications et assistants |
| **Sécurité** | Sécurité, avec ses sous-sections : Deux facteurs · Connexion · Sessions · Clés de sécurité · Alertes |
| **Organisation** | Administration · Formule et facturation · Intégrations · Mises à jour |

## Les paramètres à connaître {/* #settings-worth-knowing-about */}

**Général** porte le nom affiché de l’espace de travail, le fuseau horaire, les unités de mesure, le premier jour de la semaine et la page ouverte après la connexion.

**Laboratoire** conserve le nom officiel et le numéro d’autorisation, pour que toute l’équipe puisse les citer exactement. Les comptes rendus n’impriment ni l’un ni l’autre. La page montre aussi comment est construit un numéro de prélèvement : une lettre, l’année, une suite et un caractère de contrôle.

**Notifications** décide quels événements vous parviennent par e-mail. Chacun règle les siens, et tous sont désactivés tant que vous ne les activez pas. L’e-mail qui signale un résultat critique est toujours envoyé.

**Administration** décide qui peut inviter un collègue, le rôle par défaut d’une personne invitée, et si la déconnexion est automatique. Elle est désactivée tant que le laboratoire ne la choisit pas : après 15 minutes, 30 minutes ou 2 heures sans activité, tous les jours, ou après un certain nombre de jours, de 1 à 365. Elle vaut pour toutes les personnes qui travaillent au laboratoire et s’applique dans le navigateur ; dans l’application mobile, la session reste ouverte jusqu’à ce que la personne se déconnecte. Un avertissement apparaît une minute avant. Un appareil sans connexion, ou qui a encore du travail à envoyer, reste connecté.

Seuls le propriétaire et les responsables du laboratoire peuvent modifier Laboratoire et Administration.

**La double authentification est réelle.** Enregistrer une application d’authentification crée un facteur TOTP sur votre compte, vérifié avant d’être actif. LabFlow affiche ensuite, une seule fois, dix codes de récupération à usage unique. L’écran de connexion peut mémoriser un navigateur pendant 30 jours si vous le choisissez ; un navigateur mémorisé ne suffit jamais pour signer un compte rendu ou ouvrir une page d’administration. [Le guide des deux facteurs](../developers/two-factor.md) explique les étapes du code et de la récupération.

**Le renouvellement forcé du mot de passe est désactivé, volontairement.** Il pousse les gens à choisir un mot de passe plus faible avec un chiffre à la fin et à le noter ; la longueur et un second facteur font plus qu’un calendrier.

:::note[Là où la page de sécurité est honnête sur elle-même]
La connexion à LabFlow passe uniquement par Google : un mot de passe mal saisi est donc refusé par Google avant que ce produit ne voie quoi que ce soit, et il n’y a pas ici de connexion échouée à signaler. **Les clés de sécurité s’ajoutent à votre compte Google**, là où vous vous connectez, pas à LabFlow. Une **liste par appareil n’est pas disponible**. Une session n’est pas un appareil, et la page le dit au lieu de laisser croire le contraire.
:::

## Formule et facturation, et Intégrations {/* #plan--billing-and-integrations */}

**Formule et facturation** montre la formule de cet espace de travail, ses limites et la date à laquelle cela change. Tant que le paiement par carte est activé, le propriétaire du laboratoire paie ici, sur le web, les formules Laboratoire unique ou Multisite : la carte se saisit sur la page du prestataire de paiement, et LabFlow ne détient jamais de numéro de carte. Une formule payante se renouvelle jusqu’à son annulation ; annuler arrête le renouvellement et conserve la formule jusqu’à la fin de la période. Quand il est désactivé, un changement de formule se convient avec l’équipe LabFlow et un administrateur l’applique. L’application mobile montre la formule et n’a pas de formulaire de carte. **Dépasser une limite ne supprime jamais rien** : les enregistrements au-delà du plafond passent en lecture seule, et la page dit lesquels. L’application des limites est désactivée par défaut ([Administration de la plateforme](./platform-administration.md#plans-and-limits)).

**Intégrations** énumère les systèmes partenaires avec lesquels cet espace échange des fichiers et les automates dont les résultats sont saisis. *Il n’y a pas de flux en direct*, et rien n’y affiche « Connecté » ([Interopérabilité](./interoperability.md)).

Les changements faits ici modifient ce que l’on voit ailleurs : la [fiche publique](./listing-and-my-lab.md), les [e-mails](./email-notifications.md) envoyés, et les secteurs qu’on peut attribuer à une personne dans [utilisateurs et accès](./users-and-access.md).
