---
sidebar_position: 5
slug: /user-guide/orders
sidebar_label: "Demandes"
title: "Les demandes d’analyses et leurs quatre états"
description: "Passer et suivre des demandes d’analyses dans LabFlow : quatre états, la priorité comme partie de la demande, et pourquoi « à traiter » est une question, pas un état."
keywords:
  - demande d’analyses
  - état d’une demande
  - demande en urgence
  - prescription d’analyses
  - analyse demandée
image: /img/labflow-social-card.png
---

# Demandes

**`/orders`** : *ce qui a été demandé à ce laboratoire, et où en est chaque demande*. Choisir une demande l’ouvre dans un panneau, et son identité figure dans l’adresse (`?order=`) : on peut donc envoyer un lien direct vers une demande.

`/tests/orders` et `/tests/orders/:orderId` sont d’anciennes adresses pour la même chose. Elles fonctionnent toujours : les deux redirigent ici, et la seconde **emporte la demande avec elle** au lieu de vous laisser devant la liste.

Une fois un compte rendu diffusé, un technicien principal, un pathologiste, le responsable du laboratoire ou le responsable qualité peut récupérer chaque version en **PDF** depuis le panneau. C’est le même fichier que celui que télécharge le patient, avec [un code que tout le monde peut vérifier](./patient-portal.md#the-code-on-a-printed-report).

## La forme d’une demande {/* #the-shape-of-an-order */}

**Une demande peut exiger trois tubes, et un tube peut servir à six analyses.** Cette relation de plusieurs à plusieurs est la réalité du métier, pas une gêne, et LabFlow tient donc trois enregistrements distincts : la demande, le prélèvement et **l’analyse demandée**.

L’analyse demandée compte plus qu’il n’y paraît. *Une analyse sans résultat est un état réel* : on peut la chercher, elle vieillit, et c’est elle qu’énumère une liste de travail. Fondez-la dans le résultat, et il n’y a plus rien à énumérer avant que le travail ne soit déjà fait.

## Quatre états {/* #four-statuses */}

| État | Signification |
|---|---|
| `awaiting` | Passée, rien n’est encore commencé |
| `working` | En cours |
| `complete` | Tout ce qui était demandé a été produit |
| `cancelled` | Retirée, avec la trace de la tentative intacte |

**« À traiter » n’est pas un cinquième état, c’est une question**, et la réponse est déduite, pas stockée. Une demande dont le prélèvement a été rejeté est à traiter jusqu’à l’arrivée d’un nouveau prélèvement ; en faire un état stocké y laisserait la demande pour toujours, car rien ne l’en ferait sortir.

## Priorité {/* #priority */}

`stat` · `urgent` · `routine`. La priorité **fait partie de la demande, ce n’est pas une note dessus** : une prise de sang ordinaire et une prise immédiate sont donc des objets différents pour une liste de travail, et non deux formules pour un lecteur.

La priorité enregistre **ce que le clinicien a demandé, jamais ce que le laboratoire a tenu.** Le temps réellement pris est une autre question, à laquelle répond le [tableau de bord](./dashboard.md).

## Importer une demande HL7 {/* #importing-an-hl7-order */}

**Importer une demande HL7**, dans `/orders`, lit un seul message de demande HL7 v2 (`ORM^O01`), collé ou choisi comme fichier, **dans le navigateur**. Cela crée une demande à l’état de **brouillon** et rien d’autre : une personne choisit ensuite **Passer cette demande** ou **Abandonner le brouillon** dans le panneau. Il n’y a pas de flux en direct ; voyez [Interopérabilité](./interoperability.md#hl7-v2-and-fhir-r4-as-files).

Les demandes arrivent au laboratoire par le formulaire des cliniciens, par l’accueil, par les sollicitations acceptées et par les fichiers HL7 importés, et une personne confirme chacune.

## Filtres {/* #filters */}

La liste se filtre par état, par priorité et par texte libre, et chaque filtre est tenu dans l’adresse : une vue filtrée se partage donc et survit à une actualisation.

Une fois la demande passée, le tube a sa propre fiche : [comment un prélèvement est fait, déplacé et rejeté](./specimens.md). Si quelqu’un se rend chez le patient, commencez par [réserver une visite à domicile](./home-collection.md). Ce que coûte la demande se trouve dans [factures et paiements](./billing.md).
