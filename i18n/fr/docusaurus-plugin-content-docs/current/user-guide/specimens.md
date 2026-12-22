---
sidebar_position: 6
slug: /user-guide/specimens
title: Prélèvements et chaîne de traçabilité
description: "Comment LabFlow suit un tube : six états, sept événements de traçabilité, un état lu dans la chaîne et non saisi à la main, et les tournées de prélèvement."
keywords:
  - chaîne de traçabilité
  - suivi des prélèvements
  - état d’un prélèvement
  - historique de traçabilité
  - rejet d’un prélèvement
  - tournée de prélèvement
image: /img/labflow-social-card.png
---

# Prélèvements et chaîne de traçabilité

**`/samples`** : *chaque tube détenu par le laboratoire, et l’endroit où il se trouve maintenant*. **`/samples/:accession`** est un prélèvement.

L’adresse porte le **numéro de prélèvement**, pas un identifiant interne. C’est voulu : ce numéro n’est ni un nom ni une date de naissance, et c’est le seul identifiant qu’une personne qui tient un tube peut réellement taper.

## Une demande, plusieurs tubes {/* #one-order-more-than-one-tube */}

Les tubes prélevés pour une même demande sont des **prélèvements distincts, avec des numéros distincts, une traçabilité distincte et des sorts distincts.** L’un peut être rejeté pendant que l’autre est analysé. Les fondre en une seule fiche, c’est rendre un système de laboratoire incapable d’exprimer la moitié d’une vraie journée.

## La chaîne de traçabilité {/* #the-custody-trail */}

Chaque main par laquelle passe un prélèvement est une ligne : qui, quand, où, et dans quel état il était. C’est cette trace que lit une enquête six mois plus tard, quand un résultat est mis en doute, et c’est pourquoi **un prélèvement rejeté porte un motif et pas seulement un état**.

La chaîne est **en ajout seul**. Rien n’y est modifié, et rien n’en est retiré.

### Sept types d’événement {/* #seven-event-kinds */}

| Type | Change l’état ? |
|---|---|
| `collected` | Oui |
| `received` | Oui |
| `stored` | Oui |
| `rejected` | Oui |
| `discarded` | Oui |
| `in_transit` | **Non** : une observation sur l’endroit où il est |
| `temperature_excursion` | **Non** : une observation sur ses conditions |

Un écart de température noté tardivement est ajouté, **il n’écrase rien**. LabFlow note qu’un écart a eu lieu et qui ou quoi l’a signalé ; il ne lit pas votre réfrigérateur.

### Six états {/* #six-statuses */}

`expected` · `collected` · `received` · `stored` · `rejected` · `discarded`

`expected` est l’état d’un prélèvement sans aucun événement. Les cinq autres viennent chacun de l’événement du même nom.

:::info[L’état n’est pas un champ que vous pouvez modifier]
**L’état d’un prélèvement est un cache de la dernière ligne de traçabilité, et aucun rôle n’a le droit de l’écrire directement.** Il est recalculé à partir de toute la chaîne chaque fois qu’un événement s’ajoute. C’est ce qui empêche l’état et la chaîne de se contredire, y compris pour un prélèvement refusé, qu’on ne peut pas remettre en circulation en silence en le scannant sur une paillasse.
:::

## Tournées de prélèvement {/* #collection-runs */}

**`/samples/collections`** : *les circuits qui apportent les prélèvements*. Une tournée est `scheduled`, `running` ou `complete` ; chaque arrêt est `pending`, `en route` ou `done`.

Cette page est le **tableau** des tournées. La préparation des trajets et l’optimiseur sont dans le [prélèvement à domicile](./home-collection.md) ; le rapprochement de ce qui a été noté sur place est dans les [saisies de terrain](./field-captures.md).

La chaîne de cette page est aussi ce que décrivent, du côté de la base de données, les [dossiers et pistes](../architecture/records-and-trails.md).

**Suite :** [L’enregistrement et la paillasse →](./accessioning.md)
