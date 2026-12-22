---
slug: /user-guide/platform-administration
title: Administration de la plateforme
description: "L’administration de LabFlow : laboratoires et suspension, personnes et rôles, vue en lecture seule, formules et limites, mode maintenance et file d’examen."
keywords:
  - administration d’un LIMS
  - administration multi-laboratoire
  - limites d’une formule
  - mode maintenance
  - examen des vérifications d’identité
  - examen des candidatures
image: /img/labflow-social-card.png
---

# Administration de la plateforme

L’espace **`/admin`** est réservé aux administrateurs de la plateforme, c’est-à-dire l’équipe LabFlow, et non au personnel d’un laboratoire. Un propriétaire ou un responsable de laboratoire est refusé sur toutes ces adresses. L’administration de la plateforme est un rôle du **compte**, distinct de tout rôle dans un laboratoire.

Chaque changement fait ici est écrit avec un motif et inscrit dans la piste d’audit, avec la valeur d’avant et celle d’après quand une valeur a changé.

## Les pages {/* #the-pages */}

| Adresse | Ce que c’est |
|---|---|
| `/admin` | *« Chaque laboratoire, et ce qui vous attend. »* Des nombres, et ce qui attend depuis le plus longtemps |
| `/admin/tenants` | Les laboratoires : suspendre et rétablir |
| `/admin/users` | Les personnes, les rôles de plateforme, les droits et Voir comme. Les comptes apparaissent sous la forme `a-NNNN`, jamais par leur nom |
| `/admin/plans` | Les formules, les limites, les attributions et les dérogations |
| `/admin/advanced` · `/admin/modules` | Les réglages de la plateforme, le mode maintenance, l’application des limites, les modules et le programme de parrainage |
| `/admin/id-verifications` · `/admin/lab-applications` | La file d’examen, et un dossier sous `/:id` |
| `/admin/reports` · `/admin/revenue` · `/admin/performance` | Les statistiques de la plateforme, en trois onglets |

`/admin/panel` redirige vers `/admin`, et `/admin/permissions` vers `/admin/users`.

## Les laboratoires et la suspension {/* #laboratories-and-suspension */}

**Suspendre** un laboratoire arrête tout nouveau travail et conserve tout : personne ne peut y entrer, aucune demande n’est acceptée et aucun résultat n’est diffusé. Chaque prélèvement, résultat, compte rendu et ligne d’audit reste tel quel, et **Rétablir** annule la suspension. Ce n’est pas une suppression. C’est le serveur qui l’impose : un laboratoire suspendu disparaît de toutes les vérifications d’affiliation. À la connexion, un membre voit le laboratoire dans la liste mais ne peut pas y entrer.

## Les personnes, les rôles et Voir comme {/* #people-roles-and-view-as */}

`/admin/users` sépare deux sortes de rôles : un rôle de laboratoire appartient à une affiliation ; le rôle d’administrateur de la plateforme appartient à un compte. Un administrateur peut donner ou retirer ce rôle avec un motif, mais **pas sur son propre compte**.

**Voir comme** ouvre une vue **en lecture seule** des laboratoires d’un compte, avec son rôle et son état dans chacun. Un bandeau nomme le compte, indique que la vue est en lecture seule et quand elle se termine, et la session se ferme d’elle-même au bout de **30 minutes**. Vous restez connecté sous votre propre identité, et rien ne peut être modifié depuis cette vue.

## Formules et limites {/* #plans-and-limits */}

`/admin/plans` est l’endroit où les formules s’administrent réellement. Cinq actions, toutes auditées :

1. **Créer une formule.** Ses limites sont vides au départ, ce qui veut dire illimité.
2. **Modifier les limites d’une formule.**
3. **Donner une formule à un laboratoire** : une attribution a besoin d’une date de fin.
4. **Déroger aux limites pour un seul laboratoire.**
5. **Désactiver une formule**, sans jamais la supprimer.

Le tableau d’historique montre d’où vient chaque attribution. Une formule payée par carte apparaît comme issue d’un paiement, et une attribution en vigueur faite par un administrateur l’emporte sur elle.

**Paiement par carte** décide si un laboratoire peut payer par carte, par quel prestataire, et quel produit de ce prestataire achète quelle formule. Chaque changement est audité et demande un motif. Les abonnements d’essai du prestataire n’ouvrent aucun droit une fois l’environnement passé en production. Le chiffre d’affaires est tenu par le prestataire de paiement et n’est pas recopié ici.

**L’application des limites a son propre interrupteur, éteint par défaut.** Dépasser une limite ne supprime jamais rien ; la page Formule et facturation du laboratoire dit quels enregistrements passeraient en lecture seule.

## Réglages de la plateforme et maintenance {/* #platform-settings-and-maintenance */}

- **Modules** : Interopérabilité, Recherche et biobanques, Télémédecine, Santé des populations. Un module éteint n’est disponible pour personne, y compris les laboratoires dont la formule le comprend, et ses entrées de menu disparaissent. C’est prévu pour un module en panne ou retiré, pas pour une restriction commerciale.
- **Mode maintenance** : enregistré avec un motif et, si vous le voulez, une heure de *retour prévu*. Toute personne qui n’est pas administrateur de la plateforme voit l’écran **`/maintenance`**, et le serveur refuse ses requêtes jusqu’à ce que le mode soit éteint. Les administrateurs continuent à travailler.
- **Programme de parrainage** : voyez [Programme de parrainage](./referral-programme.md#what-an-administrator-controls).

## La file d’examen {/* #the-review-queue */}

Les vérifications d’identité, les candidatures de laboratoires, les demandes de suppression et les messages de contact forment une seule file, car c’est une seule et même situation : quelqu’un attend, vous lisez ce qu’il a envoyé, et vous décidez avec un motif. À un dossier sans justificatif, on ne peut répondre qu’en demandant ce qui manque.

L’ouverture d’un document envoyé (une pièce d’identité ou le certificat d’accréditation d’une candidature) se fait côté serveur et elle est enregistrée. Un dossier tranché nomme la personne qui a décidé sous la forme `a-NNNN`.

## Statistiques de la plateforme {/* #platform-analytics */}

Trois onglets, Activité, Facturation des laboratoires et Télémétrie, filtrés par une période d’un an au plus et par laboratoire. **Facturation des laboratoires** est ce que les laboratoires ont facturé à leurs propres patients et assureurs ; il est précisé que ce n’est pas le chiffre d’affaires de LabFlow. **Le chiffre d’affaires de la plateforme est « non calculé »**, car il se trouve chez le prestataire de paiement et n’est pas recopié ici.

**À lire aussi :** [Inscrire un laboratoire](./listing-and-my-lab.md) · [Conformité et piste d’audit](./compliance-and-audit.md)
