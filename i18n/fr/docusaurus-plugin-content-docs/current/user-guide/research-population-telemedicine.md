---
slug: /user-guide/research-population-telemedicine
title: Recherche, santé des populations et télémédecine
description: "Trois petites parties de LabFlow et leurs limites : la recherche liée au consentement, des comptages sans liste, et une télémédecine qui n’exerce pas."
keywords:
  - consentement de biobanque
  - export dépersonnalisé
  - comptages de santé des populations
  - télémédecine au laboratoire
  - prélèvements pour la recherche
image: /img/labflow-social-card.png
---

# Recherche, santé des populations et télémédecine

Ces trois parties sont volontairement petites, et chacune est un module qu’un administrateur de la plateforme peut éteindre pour tout le monde (voyez [Administration de la plateforme](./platform-administration.md#platform-settings-and-maintenance)). Chacune tient en une page à onglets.

## Recherche {/* #research */}

**`/research/biospecimens`**, **`/research/consents`**, **`/research/analytics`**, **`/research/deidentify`**, **`/research/genomics`** : *« Les prélèvements gardés pour la recherche, et le consentement qui vous permet de les garder. »*

- **Les études** s’ajoutent dans l’onglet Consentements, avec un code d’étude et un titre.
- **Garder un prélèvement pour la recherche exige un consentement en vigueur** pour cette étude ; sinon, l’enregistrement est refusé.
- Un consentement note la version de la notice d’information que le patient a acceptée. Un retrait est inscrit dans l’historique, jamais traité comme une suppression.
- **Les tailles de cohorte** utilisent une tranche d’âge, jamais une date de naissance, et un nombre inférieur à cinq n’est pas affiché.
- **L’export dépersonnalisé** produit un jeu de données qu’un chercheur peut emporter. La clé de réidentification reste au laboratoire.
- **La génomique** note l’envoi vers un autre établissement et, plus tard, la date d’arrivée du compte rendu.

## Santé des populations {/* #population-health */}

**`/population/surveillance`**, **`/population/chronic-care`**, **`/population/sdoh`**, **`/population/vaccinations`** : *« Des nombres, pas des personnes. »* Cette partie répond à « combien », jamais à « qui ».

- **Surveillance** compte les résultats positifs par semaine et par analyse. **LabFlow n’envoie pas de déclaration de maladie à déclaration obligatoire.**
- **Soins chroniques** compte trois cohortes fixes reconnues par leur code LOINC (HbA1c, DFGe, LDL sur les deux derniers résultats). Une analyse ne compte que si le laboratoire lui a associé son code LOINC.
- **La vue par point de prélèvement** regroupe uniquement par point de prélèvement, jamais selon une caractéristique d’une personne, et masque tout nombre inférieur à cinq.
- **Sérologie** compte les résultats *« compatibles avec une immunité »*, jamais « immunisés ». Les résultats qui comptent se règlent analyse par analyse, dans le formulaire de l’analyse.

## Télémédecine {/* #telemedicine */}

**`/telemedicine/consultations`**, **`/telemedicine/education`**, **`/telemedicine/medications`**, **`/telemedicine/symptom-checker`** : *« Quatre services à distance, et aucun ne pratique la médecine. »*

- **Consultations** : un rendez-vous avec un clinicien, *« une réservation, pas un dossier clinique ».* Annuler garde la réservation, marquée comme annulée ; personne n’est prévenu automatiquement.
- **Information** : des articles qui expliquent une analyse, jamais un résultat.
- **Médicaments** : déclarés par le patient et présentés comme tels, avec une note facultative sur les analyses qu’un médicament peut perturber.
- **Vérificateur de symptômes** : la page explique pourquoi elle refuse d’en être un et oriente plutôt vers une consultation.

Un échantillon gardé pour une étude commence comme un [prélèvement](./specimens.md) ordinaire, fait à un [patient enregistré](./patients.md).

**À lire aussi :** [Rapports et analyses](./analytics.md) · [Conformité et piste d’audit](./compliance-and-audit.md)
