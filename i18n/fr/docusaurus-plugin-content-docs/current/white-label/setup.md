---
title: Mettre en place une installation sous licence
description: "Ce qui se passe entre le paiement d’une licence LabFlow en marque blanche et le moment où votre installation répond sur votre domaine, étape par étape."
keywords:
  - mise en place de LabFlow en marque blanche
  - installation en marque blanche
  - LIMS sur son propre domaine
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Mettre en place une installation sous licence

1. **Vous choisissez les plateformes et vous payez.** La [page des prix](https://labflow.aoneahsan.com/white-label/pricing/) demande à notre service de licences le total de votre sélection et ouvre sa page de paiement pour ce montant. Vous payez par virement bancaire sur notre compte Wise et vous y saisissez la référence du virement.
2. **L’e-mail de licence arrive.** Il part une fois le virement confirmé, avec la clé de licence et son certificat. La page où vous revenez après le paiement lit la commande une fois et n’accorde rien à elle seule.
3. **Vous répondez avec votre domaine et votre image de marque.** Le domaine reste enregistré à votre nom. Envoyez vos fichiers de logo et vos couleurs dans la même réponse.
4. **Nous installons.** Nous relions le domaine, mettons en place son certificat, appliquons votre marque et vous envoyons l’adresse dès qu’elle répond.

Aucun délai n’est promis pour l’étape 4 : il dépend du DNS de votre domaine et de l’arrivée de vos fichiers.

## La part du travail qui revient au laboratoire {/* #the-laboratorys-half-of-the-work */}

Quand l’adresse répond, c’est un LabFlow vide. Quatre choses ne peuvent venir que de votre laboratoire, dans l’ordre où elles dépendent les unes des autres :

| Première semaine | Pourquoi à ce moment-là |
|---|---|
| [Créer le laboratoire](../getting-started/create-or-join-a-laboratory.md) : nom, ville, secteurs, fuseau horaire | Tout le reste appartient à un laboratoire, et les secteurs que vous cochez deviennent les droits de diffusion que vous accordez |
| [Saisir le catalogue des analyses](../user-guide/test-catalogue.md) et ses [intervalles de référence](../user-guide/panels-and-reference-ranges.md) | Les deux arrivent vides, exprès. Les intervalles doivent être ceux que vous avez vérifiés pour vos propres méthodes |
| [Ajouter les matériaux de contrôle](../user-guide/quality-control.md), avec une moyenne et un écart-type établis sur au moins vingt séries | Tant qu’un matériau n’a pas ces chiffres, une série de contrôle n’a rien à quoi être comparée |
| [Inviter le personnel](../user-guide/users-and-access.md) et dire qui peut diffuser quoi | Une invitation part vers une adresse Google ; réunissez-les donc d’abord |

Enregistrez ensuite un patient fictif, demandez une analyse et menez-la jusqu’au [résultat diffusé](../user-guide/result-review-and-release.md), à votre marque, avant l’arrivée d’un vrai prélèvement.

## À régler avant de payer {/* #things-worth-settling-before-you-pay */}

- **Qui détient l’accès au domaine.** Relier votre adresse demande d’ajouter un enregistrement DNS, et c’est l’étape qui attend le plus souvent quelqu’un.
- **Si votre personnel a des comptes Google.** LabFlow ne garde aucun mot de passe, ni dans une installation sous licence ni dans la nôtre.
- **Ce que deviennent les anciens résultats.** Rien n’est importé : votre ancien système doit donc rester consultable.

## Ce que sert l’installation {/* #what-the-deployment-serves */}

Chaque installation sous licence sert son fichier de licence sous `/.well-known/labflow-white-label-license.json`, avec son certificat en PDF à côté. Nous ajoutons les deux à l’installation ; vous n’avez rien à faire. N’importe qui peut les contrôler sur la [page de vérification](https://labflow.aoneahsan.com/verify-license/).
