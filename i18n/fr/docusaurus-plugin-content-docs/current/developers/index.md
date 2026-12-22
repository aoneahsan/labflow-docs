---
sidebar_position: 1
slug: /developers/
title: "LabFlow pour les développeurs"
description: "Lire les données de LabFlow depuis un script, un assistant IA, un autre système ou un agenda : ses comptes rendus pour un patient, des données non identifiantes ailleurs."
keywords:
  - api labflow
  - api de laboratoire
image: /img/labflow-social-card.png
---

# LabFlow pour les développeurs

**LabFlow peut être lu de l’extérieur, et seulement lu.** Un patient peut demander à un assistant de résumer ses comptes rendus ; un responsable de laboratoire peut mettre les délais et le contrôle qualité dans un tableur, ou être prévenu dès qu’un automate est mis hors service. Rien d’extérieur n’écrit jamais dans LabFlow, et aucune connexion du personnel ne voit qui est un patient.

## Qui atteint quoi ? {/* #who-reaches-what */}

| Vous êtes | Les applications externes peuvent lire | Jamais |
|---|---|---|
| Un **patient** (compte du portail) | Vos comptes rendus diffusés et leurs résultats, vos demandes et visites, vos factures | Les dossiers de quelqu’un d’autre |
| **Du personnel** (membre d’un laboratoire) | Les nombres de la charge de travail et des délais, les matériaux et séries de contrôle, le matériel et ses échéances, le stock et les lots, le catalogue des analyses, chacun seulement si votre rôle ouvre ce domaine dans LabFlow | Le nom d’un patient, sa date de naissance, ses coordonnées, son numéro de dossier, le lien entre un prélèvement et lui, ou un résultat |

Les patients se connectent depuis **Connexion et applications** dans le portail ; le personnel depuis **Paramètres → Applications et assistants**.

## De quelle entrée avez-vous besoin ? {/* #which-door-do-you-need */}

| Vous voulez | Utilisez |
|---|---|
| Qu’un script ou un autre système lise | Une [clé d’accès](./authentication.md) et l’[API](./api.md) |
| Que Claude, ChatGPT, Claude Code ou Cursor lise | La [connexion MCP](./mcp.md) |
| Que votre serveur soit prévenu quand quelque chose se passe | Les [webhooks](./webhooks.md) |
| Les visites ou les échéances du matériel dans votre agenda | Un [calendrier](./calendar-feed.md) |
| Que votre compte soit protégé pendant que tout cela est activé | Les [deux facteurs](./two-factor.md) |

## Limites {/* #limits */}

| Limite | Gratuite | Laboratoire unique | Multisite | Plateforme |
|---|---|---|---|---|
| Clés d’accès | 5 | 25 | 50 | 50 |
| Requêtes à l’API par jour | 5 000 | 50 000 | 100 000 | 100 000 |
| Adresses de webhook | 3 | 20 | 40 | 40 |
| Applications connectées | 3 | 10 | 25 | 25 |
| Calendriers | 2 | 10 | 20 | 20 |

Un compte de patient suit toujours la colonne Gratuite. Un membre du personnel suit la formule la plus élevée parmi ses laboratoires.
