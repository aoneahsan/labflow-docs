---
slug: /user-guide/listing-and-my-lab
title: Inscrire un laboratoire et Mon laboratoire
description: "Comment un laboratoire demande à figurer dans l’annuaire de LabFlow, comment sa candidature est examinée, et l’espace Mon laboratoire réservé au propriétaire."
keywords:
  - inscrire un laboratoire
  - annuaire de laboratoires
  - propriétaire de laboratoire
  - examen d’une candidature
  - fiche publique d’un laboratoire
  - demandes de cliniciens
image: /img/labflow-social-card.png
---

# Inscrire un laboratoire et Mon laboratoire

Un laboratoire n’apparaît dans l’annuaire public, sous `/laboratories`, qu’après l’examen de sa candidature par une personne de l’équipe LabFlow. **L’inscription d’un laboratoire n’est pas en libre-service**, car une fiche est une affirmation sur laquelle un clinicien s’appuie.

Cette page s’adresse aux propriétaires de laboratoire. La création de l’espace de travail lui-même est décrite dans [Créer ou rejoindre un laboratoire](../getting-started/create-or-join-a-laboratory.md).

## Poser sa candidature {/* #applying */}

**`/apply-lab-owner`** : *« Quatre étapes, et une personne lit la quatrième. »*

| Étape | Ce que vous donnez |
|---|---|
| **01 L’organisation** | Nom officiel (raison sociale), numéro d’immatriculation, ville principale |
| **02 Votre activité** | Les secteurs que vous exploitez sur place. Les analyses que vous sous-traitez se déclarent plus tard, une par une, dans votre catalogue |
| **03 Justificatifs** | Le certificat d’accréditation, en PDF, JPG ou PNG, de 8 Mo au plus |
| **04 Notre examen** | Une personne de l’équipe LabFlow examine la candidature |

Une candidature peut être laissée en cours ; le brouillon est conservé jusqu’à l’envoi. **Rien n’est publié avant la fin de l’examen, et une candidature rejetée ne publie rien du tout.**

## Suivre la candidature {/* #following-the-application */}

**`/lab-application/status`** montre où elle en est. Les issues possibles :

- **Approuvée** : *« Votre laboratoire est inscrit. »* La fiche commence à l’état de brouillon ; rien n’est public tant que vous ne la publiez pas.
- **Non approuvée** : le motif de l’examinateur est affiché, et **Répondre et renvoyer** rouvre la même candidature avec vos réponses dedans. On répond donc à un refus, on ne recommence pas.
- **Retirée** : vous l’avez fermée, et vous pouvez en envoyer une nouvelle quand vous serez prêt.

Le côté de l’examinateur est décrit dans [Administration de la plateforme](./platform-administration.md#the-review-queue).

## Mon laboratoire {/* #my-lab */}

L’espace du propriétaire, dans son menu, sous **Mon laboratoire** et **Demandes**.

| Adresse | Ce que c’est |
|---|---|
| `/my-lab` | Les sollicitations en attente depuis plus d’un jour ouvré, les analyses du mois, qui peut diffuser, les vues de la fiche |
| `/my-lab/profile` | La fiche publique : *« Tout ce qui est sur cette page est une promesse faite à un inconnu. »* Un aperçu y est construit avec les mêmes champs que la vraie carte de l’annuaire |
| `/my-lab/staff` | Les personnes, leurs rôles, l’état de leur vérification d’identité et leur site |
| `/my-lab/locations` | Les points de prélèvement |
| `/my-lab/tests` | Le catalogue tel que le lit l’annuaire, avec un prix publié si vous le souhaitez |
| `/my-lab/analytics` | Le délai de la réception au résultat, le volume, et une comparaison avec des laboratoires semblables |
| `/my-lab/requests` · `/my-lab/requests/:requestId` | Les sollicitations envoyées à votre laboratoire |

Les trois listes sont lues par l’annuaire public : une erreur laissée ici se retrouve donc là où un clinicien la voit.

**Vues de la fiche** compte les visites de votre fiche publique sur les 30 derniers jours : une par visiteur et par jour, jamais un membre de votre propre laboratoire ni un visiteur automatisé. Rien n’est conservé sur le visiteur, seulement le jour et le nombre.

`/my-lab/analytics` n’affiche rien tant qu’il n’y a pas assez de travail à mesurer : *moins de 30 résultats, c’est du bruit*. La comparaison n’a pas de titre quand il y a moins de cinq laboratoires semblables.

## Sollicitations {/* #requests */}

Une sollicitation demande à un laboratoire *s’il peut prendre ce travail*. Ce n’est ni une réservation ni un devis. Elle va à un seul laboratoire ; envoyer le même travail à trois, c’est trois sollicitations.

- **Reçues** (`/my-lab/requests`) : des cliniciens attendent votre réponse. Accepter la sollicitation d’un clinicien est ce qui lui permet de [vous passer des demandes](./clinician-portal.md#getting-a-laboratory-to-accept-your-orders).
- **Envoyées** (`/requests/new`, puis `/my-requests`) : celles que vous avez envoyées à d’autres laboratoires. Il n’y a rien à accepter de votre côté ; la page montre s’ils ont répondu et depuis combien de temps vous attendez.

**À lire aussi :** [Utilisateurs et accès](./users-and-access.md) · [Programme de parrainage](./referral-programme.md)
