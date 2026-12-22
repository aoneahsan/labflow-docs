---
slug: /user-guide/referral-programme
title: Programme de parrainage
description: "Le parrainage dans LabFlow : votre lien, quand un parrainage est confirmé, les points et les badges, et les mois de formule gardés sur votre compte."
keywords:
  - programme de parrainage
  - lien de parrainage
  - récompenses de parrainage
  - mois de formule LabFlow
image: /img/labflow-social-card.png
---

# Programme de parrainage

**`/profile/referrals`**, accessible par le bouton **Parrainages** de votre profil. *« Partagez votre lien. Quand une personne crée un compte LabFlow à partir de ce lien, le parrainage est compté ici. Vous voyez combien de personnes se sont inscrites, jamais qui elles sont. »*

LabFlow n’envoie rien en votre nom. Le lien est la seule chose que produit la page.

## Votre lien {/* #your-link */}

Le lien a la forme `/register?ref=CODE`. Il ne compte que pour un **nouveau** compte, et il est rattaché à la création de ce compte, jamais plus d’une heure après. Un compte qui existait déjà ne peut pas être parrainé.

Un parrainage est **confirmé à la création du compte** : la connexion passe par Google, l’adresse est donc déjà vérifiée. Un parrainage dont on découvre ensuite qu’il vient d’un compte supprimé ou abusif est marqué **annulé** ; il reste compté au lieu de disparaître, et une ligne de correction retire ce qu’il avait ajouté.

## Ce qu’apporte un parrainage confirmé {/* #what-a-confirmed-referral-adds */}

La page énonce la règle en vigueur en une phrase, construite avec les nombres de l’administrateur. En voici les éléments :

- **Des points** sur votre compte, que vous possédiez un laboratoire ou non.
- **Un badge de parrainage**, daté. Les badges se cumulent : un par parrainage confirmé.
- **Des mois de formule**, après un certain nombre de parrainages confirmés. Ils sont **gardés sur votre compte**, pas appliqués automatiquement.

**Utiliser un mois de formule** est une étape volontaire : choisissez **un laboratoire que vous possédez**. Le mois ne s’applique qu’à lui, jamais à tous les laboratoires dont vous êtes membre. Si vous n’en possédez aucun, le mois reste sur votre compte jusqu’au jour où ce sera le cas. Un mois accordé prolonge une formule payante que vous avez déjà au lieu de la remplacer : il commence à la fin de votre formule actuelle.

Tout ce qui est gagné figure dans un tableau **en ajout seul**. Rien n’est modifié après écriture ; une correction a sa propre ligne.

## Quand le programme est en pause {/* #when-the-programme-is-paused */}

Votre lien fonctionne toujours et un nouveau compte y est toujours rattaché, mais **rien n’est attribué**. La page le dit en une phrase.

## Ce que règle un administrateur {/* #what-an-administrator-controls */}

Sous **Programme de parrainage**, dans les réglages de la plateforme (voyez [Administration de la plateforme](./platform-administration.md#platform-settings-and-maintenance)), chaque nombre est un champ de l’administrateur, lu par le serveur quand un parrainage est confirmé :

| Champ | Remarques |
|---|---|
| Activé / désactivé | Désactivé arrête toutes les attributions |
| Points par parrainage confirmé | |
| Badge | *Parrainage (daté, cumulable)* |
| Parrainages confirmés pour obtenir une formule | Au moins 1 |
| Mois accordés · Formule accordée | Formules payantes actives uniquement |
| Plafond de mois de formule sur douze mois glissants | Vide signifie sans plafond, ce qui est le réglage par défaut. Au-delà, les points et le badge sont toujours attribués ; seul le mois de formule s’arrête |

Un changement vaut pour le prochain parrainage confirmé. **Rien de ce qui a déjà été attribué n’est réécrit.**
