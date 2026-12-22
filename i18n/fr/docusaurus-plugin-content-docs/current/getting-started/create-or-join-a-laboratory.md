---
sidebar_position: 2
slug: /getting-started/create-or-join-a-laboratory
title: Créer un laboratoire ou en rejoindre un
description: "L’assistant de configuration de LabFlow : cinq étapes pour créer un laboratoire, ses secteurs et son accréditation, inviter des collègues, et la règle des noms."
keywords:
  - mise en route de LabFlow
  - créer un laboratoire
  - assistant de configuration du laboratoire
  - secteurs du laboratoire
  - certificat d’accréditation
  - inviter des collègues
image: /img/labflow-social-card.png
---

# Créer un laboratoire ou en rejoindre un

Dans LabFlow, tout appartient à un laboratoire. Un compte connecté sans affiliation active est envoyé vers **`/onboarding`** depuis toutes les routes internes, car il n’y a nulle part ailleurs où il puisse être utile.

Toute personne connectée peut ouvrir l’assistant.

## Les cinq étapes {/* #the-five-steps */}

`/onboarding` porte l’étape dans l’adresse (`?step=`) : une configuration à moitié faite survit donc à une actualisation. `/onboarding/setup-laboratory` est le même assistant, ouvert à l’étape du laboratoire.

| Étape | Ce qu’elle demande |
|---|---|
| **Vos coordonnées** | Prénom, nom, adresse de connexion, numéro de téléphone direct |
| **Le laboratoire** | Son nom, sa ville et son accréditation : CAP, un programme national ou régional, ou aucune déclarée. Un programme demande un numéro de certificat, une date d’expiration et, si vous le voulez, le certificat lui-même |
| **Secteurs** | Les secteurs qui fonctionnent réellement ici |
| **Collègues** | Leurs adresses de connexion Google, pour que les invitations partent avec le laboratoire |
| **Relecture** | Tout, avant que quoi que ce soit ne soit créé |

L’étape de relecture existe parce que l’assistant entier est **une seule écriture**. Rien n’est créé avant que vous ne terminiez ; ensuite, le laboratoire, ses paramètres, ses secteurs, votre affiliation de propriétaire, votre profil et le brouillon de sa fiche publique sont créés **en une seule transaction** : tout, ou rien.

## La règle du nom déjà pris {/* #the-taken-name-rule */}

Un nom de laboratoire est refusé quand une fiche **publiée** le porte déjà, ou quand le même nom existe déjà **dans la même ville**. Deux laboratoires appelés « City Lab » dans deux villes différentes restent autorisés ; deux dans la même ville, non.

La vérification a lieu **avant tout envoi de fichier** : un nom refusé ne vous coûte donc jamais un envoi.

## Les secteurs forment un seul vocabulaire {/* #departments-are-one-vocabulary */}

Les secteurs que vous cochez sont les neuf mêmes mots utilisés partout ailleurs dans le produit : sur votre fiche publique, et comme **périmètre de diffusion** accordé à chaque collègue dans `/users`. Avec un seul vocabulaire, l’autorisation d’un technicien de diffuser l’hématologie veut dire la même chose que la déclaration du laboratoire qu’il pratique l’hématologie.

## Le fuseau horaire {/* #the-time-zone */}

L’assistant déduit un fuseau horaire de la ville saisie, ou, à défaut, reprend celui de l’appareil. Il est **affiché dans le champ**, jamais un UTC silencieux, et il devient le réglage du laboratoire.

## Inviter des collègues {/* #inviting-colleagues */}

Les invitations sont envoyées pendant la création du laboratoire. **Une invitation dont l’e-mail ne part pas est supprimée**, si bien qu’aucune invitation à moitié faite ne reste ; la page vous dit quelles adresses ont été servies. Une invitation qui échoue n’annule pas le laboratoire.

Les collègues acceptent en se connectant avec l’adresse invitée et en choisissant le laboratoire. D’autres peuvent être ajoutés plus tard : voyez [utilisateurs et accès](../user-guide/users-and-access.md).

## Le certificat d’accréditation {/* #the-accreditation-certificate */}

Si vous en joignez un, il est envoyé comme **objet privé**. Le navigateur ne peut absolument pas lire son identifiant de stockage, et c’est la même règle qui protège les [pièces d’identité](../user-guide/profile-and-identity.md).

## Ce que l’assistant ne fait pas {/* #what-the-wizard-does-not-do */}

Il crée le laboratoire, ses personnes et le brouillon de sa fiche. Il ne charge **pas** de catalogue d’analyses, d’intervalles de référence ni de seuils critiques : c’est à vous de les définir, et l’assistant le dit à la fin au lieu de faire semblant. LabFlow ne livre aucun menu national d’analyses ni aucun intervalle clinique par défaut ; en livrer reviendrait à vous imposer par défaut les décisions cliniques de quelqu’un d’autre.

Commencez par [le catalogue des analyses](../user-guide/test-catalogue.md).

Les nouveaux collègues peuvent [suivre le parcours de chaque page](./tours-and-walkthrough.md) à leur première connexion. Un laboratoire qui vient d’un autre système devrait d’abord lire [ce qui peut et ne peut pas passer dans LabFlow](../compare/index.md).

**Suite :** [Se repérer →](./finding-your-way-around.md)
