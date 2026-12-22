---
sidebar_position: 16
slug: /user-guide/tools
sidebar_label: "Outils pratiques"
title: "Calcium corrigé, trou anionique et numérisation"
description: "Les petits outils de LabFlow : calcium corrigé et trou anionique, pourquoi aucun ne s’enregistre au dossier, et la numérisation qui classe un bon de demande."
keywords:
  - calculateur de laboratoire
  - calcium corrigé
  - trou anionique
  - numérisation de documents
  - numérisation d’un bon de demande
image: /img/labflow-social-card.png
---

# Outils pratiques

Une page, deux onglets : **`/tools/calculators`** et **`/tools/document-scanner`**.

## Calculateurs {/* #calculators */}

Il y en a deux, tous deux intégrés :

| Calculateur | Formule |
|---|---|
| **Calcium corrigé** (selon l’albumine) | `corrected = total + 0.02 × (40 − albumin)` |
| **Trou anionique** (sans le potassium) | `gap = Na − (Cl + HCO₃)` |

Les deux affichent leur convention à côté du nombre, car toutes deux varient d’un site à l’autre. La référence de 40 g/L et le facteur 0,02 sont propres à chaque laboratoire, et les deux conventions du trou anionique diffèrent d’environ 4 mmol/L, soit l’essentiel de l’intervalle de référence. La convention est donc écrite et non supposée.

Les unités sont indiquées sur chaque champ pour la même raison : une créatinine en µmol/L passée dans une équation en mg/dL donne une réponse plausible et fausse.

### Il n’y a pas de bouton « enregistrer au dossier », et il n’y en aura pas {/* #there-is-no-save-to-record-button-and-there-will-not-be-one */}

Une valeur calculée n’a derrière elle ni prélèvement, ni méthode, ni contrôle qualité. Classée dans le dossier d’un patient, elle se trouverait à côté de résultats mesurés et leur ressemblerait en tout point, et un contrôle delta comparerait ensuite une vraie mesure à une estimation arithmétique.

Si un laboratoire rend une grandeur calculée, elle est **définie comme analyse calculée dans le bilan, demandée, et produite par le même parcours que tous les autres résultats.**

## Numérisation de documents {/* #document-scanner */}

Pour les bons de demande, les formulaires de consentement et les lettres d’orientation. JPEG, PNG ou PDF, 5 Mo au plus, au moins 1000 × 640, avec le bon entier dans l’image, signature du clinicien comprise.

Les deux limites refusent pour une raison que la page donne :

- **Trop grand** : une photo à la pleine résolution du téléphone. Une numérisation à plat ou un PDF est plus léger et bien plus facile à lire.
- **Trop petit** : *un bon photographié de l’autre côté d’un bureau perd l’écriture manuscrite bien avant qu’on ne s’en aperçoive ; il est donc refusé ici au lieu d’être classé illisible.*

Une numérisation se rattache à **un patient** (par son numéro de dossier médical) ou à **une demande** (par le numéro imprimé sur l’étiquette du prélèvement, et non par celui de la demande, car une demande peut porter plusieurs prélèvements et le document n’appartient qu’à l’un d’eux). Une référence que ce laboratoire ne possède pas est refusée : *un document classé chez le mauvais patient est découvert par un audit, pas par la personne qui l’a classé.*

**La page elle-même ne stocke rien.** Le document est rattaché par la fiche à laquelle il appartient, là où se trouvent la règle de conservation et la ligne d’audit. Un outil qui classerait des documents de son côté créerait des enregistrements dont personne ne pourrait ensuite rendre compte.
