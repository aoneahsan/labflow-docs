---
sidebar_position: 21
slug: /user-guide/appointments-and-calendar
title: Les rendez-vous et le calendrier
description: "L’agenda et le calendrier de LabFlow : pourquoi les retards ont leur propre groupe, pourquoi les créneaux se calculent à la demande, et l’arrivée distincte du passage."
keywords:
  - rendez-vous au laboratoire
  - réservation d’une prise de sang
  - calendrier des rendez-vous
  - modèle de disponibilité
  - réservation d’un créneau
image: /img/labflow-social-card.png
---

# Les rendez-vous et le calendrier

## Les retards ont leur propre groupe, ce n’est pas un tri {/* #overdue-is-its-own-bucket-not-a-sort-order */}

**`/appointments`** : toutes les réservations, en quatre groupes : en retard, aujourd’hui, à venir et passées.

Un rendez-vous dont le créneau est passé sans que personne ne l’ait marqué honoré, annulé ou manqué n’est pas « un rendez-vous à venir plus ancien ». C’est une décision que quelqu’un doit prendre. Mêlé à une liste triée par date, il glisse hors de l’écran, et c’est ainsi qu’une absence devient un trou inexpliqué dans le dossier d’un patient.

Le groupe est calculé dans la base de données, dans le fuseau horaire de votre laboratoire, d’après l’horloge de la base. Un navigateur qui le calculerait lui-même aurait une seconde définition d’« aujourd’hui », et les deux se contredisent à minuit pour quiconque n’est pas assis là où se trouve le serveur.

## Chaque changement est une ligne, et l’un d’eux ne déplace rien {/* #every-transition-is-a-row-and-one-of-them-moves-nothing */}

Un état n’est jamais écrasé sur place. Confirmer une réservation, noter une arrivée, commencer, terminer, annuler ou marquer une absence ajoute chaque fois une ligne, car *« quand est-ce devenu une absence, et qui l’a décidé »* est une question que quelqu’un finit par poser.

**Noter l’arrivée et commencer sont deux faits différents.** Se présenter à l’accueil et être pris en charge se passent à quelques minutes d’écart, le plus souvent avec des personnes différentes. L’arrivée est donc enregistrée et attribuée, et elle ne déplace rien : la réservation reste prévue jusqu’à ce que quelqu’un commence. Un vocabulaire qui fondrait les deux perdrait celui que l’agent d’accueil note réellement.

Seuls les changements qui ont un sens sont proposés. Un rendez-vous terminé n’affiche aucune commande, au lieu de commandes grisées, et la base de données refuse de toute façon un changement impossible : la prudence de la page est une politesse, pas une barrière.

## Un créneau est calculé, jamais stocké {/* #a-slot-is-computed-never-stored */}

**`/calendar`** : le mois sous forme de grille, avec une vue par semaine et une vue par jour à côté.

LabFlow stocke un modèle d’ouverture hebdomadaire et des exceptions datées. Les créneaux libres sont calculés au moment où vous les demandez : on déploie le modèle, on retire les exceptions, on retire ce qui est déjà réservé, on écarte ce qui a déjà commencé.

Une table de créneaux tout faits doit être prolongée indéfiniment, refaite à chaque changement d’horaires et rapprochée des réservations qui pointent déjà vers les anciennes lignes. Personne ne devrait avoir à penser à ce travail : LabFlow ne le crée donc pas.

## Sept colonnes à toutes les largeurs {/* #seven-columns-at-every-width */}

Réduire un mois à une colonne donne une liste, pas un calendrier. Là où un écran étroit a besoin d’une liste, il reçoit la **vue par jour**, qui est une autre vue et qui le dit. La grille du mois, elle, défile sur le côté. Une grille qui devient autre chose en silence, c’est ce qui fait perdre confiance dans une commande.

## Deux personnes, un seul fauteuil {/* #two-people-one-chair */}

Deux agents d’accueil peuvent choisir le même créneau à la même seconde. La réservation est tranchée dans une transaction : une seule des deux personnes l’obtient, et l’autre est prévenue aussitôt et se voit proposer le suivant. La vérification dans le navigateur est une politesse ; ce n’est jamais elle qui empêche une double réservation.
