---
sidebar_position: 90
slug: /roadmap
sidebar_label: État et limites
title: État et limites — ce qui n’est pas construit
description: La situation de LabFlow : les fonctions prévues existent, l’application Web est en ligne, Android est sur Google Play et les paiements par carte sont actifs. Cette page précise ce qui n’est pas construit et les garanties que LabFlow ne revendique pas.
keywords:
  - état de LabFlow
  - feuille de route LabFlow
  - limites du SIL
  - fonctions absentes
image: /img/labflow-social-card.png
---

# État et limites — ce qui n’est pas construit

**Toutes les fonctions prévues pour LabFlow sont construites, et l’application Web est en ligne sur [labflow.aoneahsan.com](https://labflow.aoneahsan.com).** Le [guide utilisateur](./user-guide/overview.md) les décrit. Cette page indique ce qui reste à terminer, ce qui n’existe pas et les garanties que LabFlow ne revendique pas.

## Construit, mais encore à terminer

| Domaine | Situation actuelle |
|---|---|
| **Application Android** | Sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). La prochaine version, 2.8.0, est construite et attend sa publication. Voir [L’application Android](./getting-started/android-app.md) |
| **Paiements par carte** | Actifs. Le propriétaire du laboratoire paie par carte l’offre Laboratoire unique ou Multisite sur le site, dans Paramètres → Abonnement et facturation ; voir [Paramètres](./user-guide/settings.md) |
| **API, MCP et webhooks** | Disponibles avec des clés d’accès, une description OpenAPI et des lectures limitées par autorisation. Le [guide développeur](./developers/index.md) précise ce que chaque connexion peut consulter |

## Fonctions souvent supposées disponibles

Certaines sont mentionnées parce qu’une ancienne version du site les annonçait. Aucune des affirmations ci-dessous n’est vraie aujourd’hui.

| Affirmation | État |
|---|---|
| Une interface HL7, ASTM ou FHIR en direct avec des analyseurs, un dossier médical informatisé ou un système hospitalier | **Non construite.** HL7 v2 et FHIR R4 peuvent être [importés et exportés comme fichiers](./user-guide/interoperability.md) ; rien n’est envoyé ni reçu automatiquement |
| Des correspondances validées avec des fournisseurs de dossiers médicaux comme Epic ou Cerner | **Non construites et jamais validées** auprès de ces fournisseurs |
| Une application iOS | **Non construite et non prévue** |
| Une extension de navigateur ou un module complémentaire de dossier médical | **Non construits** |
| Le paiement d’une facture dans le portail patient | **Non proposé.** Le patient peut indiquer au laboratoire son intention de payer ; le règlement se fait hors de LabFlow. Le propriétaire d’un laboratoire peut acheter une offre dans Paramètres → Abonnement et facturation sur le Web |
| La déclaration de maladies à une autorité de santé publique | **Non construite.** Les pages de population comptent les cas sans rien transmettre |
| Un vérificateur de symptômes ou un conseil diagnostique | **Refusés par conception.** Voir [Télémédecine](./user-guide/research-population-telemedicine.md#telemedicine) |
| L’imagerie de lames entières | **Non construite.** Le visualiseur contient une image téléversée par prélèvement |
| L’apprentissage automatique ou l’analyse prédictive | **Non construits et non prévus.** Quand LabFlow applique des règles, il calcule à partir de données enregistrées et le précise |
| Des relevés de compte patient | **Non revendiqués ici** |
| Un dossier de validation 21 CFR Part 11 | **Non construit.** Les pistes d’audit et les versions existent ; le dossier documentaire n’existe pas |
| La conformité HIPAA, une autorisation FDA, une accréditation CAP ou CLIA, ou SOC 2 | **Non revendiquées.** LabFlow prend la confidentialité des données de santé en compte ; voir [La conformité, présentée honnêtement](./intro.md#on-compliance-said-honestly) |
| Une installation sur site, un VPC dédié, un accord BAA ou une assistance téléphonique 24 h/24 | **Non proposés** |

## Deux états de résultat existants mais jamais attribués

Le vocabulaire `result_status` comporte huit valeurs. L’application peut en produire six. **`preliminary` et `validated` existent, mais aucun écran ne les attribue** : ils figurent dans le vocabulaire et les filtres parce que le flux auquel ils appartiennent existe. Cet état est indiqué ici, plutôt que de le supprimer sans explication.

Voir [Révision et publication des résultats](./user-guide/result-review-and-release.md) pour les états effectivement utilisés.
