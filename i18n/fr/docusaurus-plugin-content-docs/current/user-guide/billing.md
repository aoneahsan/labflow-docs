---
sidebar_position: 16
slug: /user-guide/billing
title: Facturation, paiements et demandes de remboursement
description: "La facturation dans LabFlow : pourquoi le solde d’une facture n’est jamais stocké, pourquoi un retard réglé en partie est « partiel », et rejet contre refus."
keywords:
  - facturation du laboratoire
  - solde d’une facture
  - affectation des paiements
  - demande de remboursement
  - taux de refus
  - taux de rejet
image: /img/labflow-social-card.png
---

# Facturation, paiements et demandes de remboursement

## Le solde n’est jamais stocké {/* #the-balance-is-never-stored */}

**`/billing`** : *ce qui est dû, recalculé chaque fois qu’on le demande*.

Le reste à payer d’une facture est un `SUM` de ses paiements. Il est **calculé dans la base de données et stocké nulle part**, et c’est une décision voulue, pas une optimisation oubliée.

> Un solde stocké a deux auteurs dès qu’autre chose peut payer une facture, et deux auteurs sur une colonne d’argent, c’est ainsi qu’un laboratoire perd le compte de ce qu’on lui doit.

Le même raisonnement régit le stock disponible et, pour la même raison, il est rappelé dans ces pages aussi.

## « En retard » est une question de date, pas un état {/* #overdue-is-a-question-about-a-date-not-a-status */}

Une **facture en retard réglée en partie apparaît comme `partial`**, pas comme `overdue`. Les deux sont vrais, et la liste doit choisir un mot ; elle choisit celui qui décrit ce qu’*est* la facture, pas ce qu’en dit le calendrier.

C’est important pour lire le résumé au-dessus du tableau. Le chiffre des retards et les lignes `overdue` de la liste qui suit répondent à des questions légèrement différentes, et une version qui les ferait concorder en additionnant deux fois les mêmes lignes présenterait un seul chiffre comme s’il y en avait deux.

## Les paiements sont affectés, et l’affectation est enregistrée à votre nom {/* #payments-are-allocated-and-an-allocation-is-recorded-against-you */}

**`/billing/payments`** : un paiement arrive, et quelqu’un décide quelle facture il règle.

Quand un paiement ne porte aucune référence de facture, il peut être rapproché à la main. **Rien dans cette fenêtre n’est suggéré, classé ni trié par montant.**

> Les factures mensuelles aux montants ronds se confondent sans cesse : un total qui correspond au centime près est une coïncidence à peu près aussi souvent qu’un indice. Affecter sur cette seule base crée deux erreurs à partir d’une seule inconnue : un compte crédité qui n’a pas payé, et un autre qu’on relance encore alors qu’il a payé.

La liste des factures ouvertes est triée **par échéance, la plus ancienne d’abord**, ce qui est l’ordre des relances, et la page le dit, pour que la facture la plus en retard, affichée en premier, ne soit pas prise pour une suggestion. Chercher par montant ne renvoie rien, volontairement. L’affectation est enregistrée au nom de la personne qui l’a faite, et l’annuler plus tard est un **nouvel événement**, pas un retour en arrière.

## Une demande rejetée et une demande refusée sont deux choses différentes {/* #a-rejected-claim-and-a-denied-claim-are-different-things */}

**`/billing/claims`** : la distinction est imposée par la base de données, pas par une convention.

- **Rejetée** : la demande n’a pas atteint l’examen. Un champ était faux, un code manquait, le fichier était illisible. Personne n’a rien décidé au sujet du soin.
- **Refusée** : elle a été examinée, et la réponse est non. Un refus porte un motif.

Une demande refusée enregistre un motif de refus ; une demande rejetée ne peut pas en porter, et un contrôle refuse la ligne qui essaierait. L’ancien système confondait les deux et sous-estimait donc les refus.

## Deux taux, deux dénominateurs {/* #two-rates-two-denominators */}

**`/billing/reports`** publie un **taux de refus** sur les demandes examinées et un **taux de rejet** sur les demandes envoyées. Ils ne sont pas interchangeables et n’ont pas le même dénominateur.

Les deux n’affichent **rien du tout** quand leur dénominateur est zéro, et jamais `0%`, qu’un lecteur prendrait pour un mois parfait au lieu d’un mois vide.

## Une facture, et le côté du patient {/* #one-invoice-and-the-patients-side */}

**`/billing/invoices/:invoiceId`** ouvre une facture avec ses lignes et ses paiements. **Une facture de patient n’est jamais payée par carte dans LabFlow** (seule la formule du laboratoire l’est). Dans le [portail patient](./patient-portal.md#invoices-without-a-checkout), un patient peut dire au laboratoire qu’il a l’intention de payer ; la facture reste impayée jusqu’à ce que le laboratoire enregistre le paiement ici.

Une facture part d’[une demande](./orders.md), et un patient voit les siennes dans [le portail](./patient-portal.md#invoices-without-a-checkout). Les encaissements dans le temps se trouvent dans [rapports et analyses](./analytics.md).
