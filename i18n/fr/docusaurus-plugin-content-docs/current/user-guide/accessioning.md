---
sidebar_position: 7
slug: /user-guide/accessioning
title: L’enregistrement et la paillasse
description: "Recevoir une livraison dans LabFlow : un numéro par tube, le format du numéro et son caractère de contrôle, et la lecture d’un lot de tubes sur une paillasse."
keywords:
  - enregistrement des prélèvements
  - numéro de prélèvement
  - caractère de contrôle
  - réception des prélèvements
  - lecture à la paillasse
image: /img/labflow-social-card.png
---

# L’enregistrement et la paillasse

## Recevoir une livraison {/* #receiving-a-delivery */}

**`/samples/register`** : *recevoir une livraison, un numéro par tube*.

L’enregistrement est le moment où le laboratoire prend la responsabilité d’un prélèvement. Il ajoute un événement de traçabilité `received`, et c’est à partir de là que se mesure le délai de rendu.

**Un numéro par tube.** Deux tubes d’une même demande reçoivent deux numéros, car à partir d’ici ils ont chacun leur traçabilité et peuvent connaître un sort différent.

### Le numéro de prélèvement {/* #the-accession-number */}

Le format est `A-YY-NNNNNNN-C` : l’année d’émission, une suite de sept chiffres tenue **par laboratoire**, et un **caractère de contrôle**.

Deux points sont essentiels :

- **Le numéro est créé par la base de données, jamais par le navigateur.** Deux techniciens qui reçoivent à la même seconde ne doivent pas pouvoir produire le même.
- **Le caractère de contrôle est là pour les fautes de frappe.** Il permet de repérer un numéro mal saisi dès la saisie, au lieu de le découvrir quand un résultat arrive chez le mauvais patient. Le même algorithme le crée et le vérifie à la lecture.

Un numéro que ce laboratoire ne possède pas ne correspond à rien. **Rien n’est inventé pour combler le vide** : ni correspondance partielle, ni proposition la plus proche.

## Lire des tubes sur une paillasse {/* #scanning-onto-a-bench */}

**`/samples/scan`** : *scanner les tubes sur la paillasse*.

La série commence vide et le journal est **du plus récent au plus ancien**, car un technicien regarde le haut d’une liste, pas le bas. Un tube déjà sur une autre paillasse est signalé comme tel au lieu d’être déplacé en silence.

Un prélèvement rejeté ne peut pas être remis sur une paillasse comme si de rien n’était. Le refus vit dans la base de données, pas seulement dans l’écran qui pose la question.

**Suite :** [Étiquettes et codes-barres →](./labels.md)
