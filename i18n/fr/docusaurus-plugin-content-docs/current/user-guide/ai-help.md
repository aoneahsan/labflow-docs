---
sidebar_position: 20.5
slug: /user-guide/ai-help
sidebar_label: "Aide par IA"
title: "L’aide par IA pour le personnel : interroger, rédiger et Speak"
description: "Demander comment fonctionne LabFlow, rédiger ou réviser une procédure, ou la dicter : limites mensuelles par formule, ce qui est envoyé, à qui, et ce qui ne l’est jamais."
keywords:
  - IA de LabFlow
  - rédaction de procédures
  - brouillon de procédure de laboratoire
  - Interroger LabFlow
  - Speak
image: /img/labflow-social-card.png
---

# L’aide par IA pour le personnel

LabFlow utilise l’IA à deux endroits : répondre aux questions sur LabFlow lui-même, et rédiger des brouillons de procédures pour votre laboratoire. **Elle ne reçoit jamais un patient, une demande, un prélèvement ou un résultat.** Ce que vous écrivez ou dites est envoyé tel quel : n’y mettez donc ni nom ni identifiant de patient.

## Interroger LabFlow {/* #ask-about-labflow */}

Ouvrez **Aide** dans la barre du haut et choisissez **Interroger LabFlow**. Écrivez une question, par exemple *comment un résultat rectifié est-il communiqué ?* La réponse vient des pages d’aide publiques de LabFlow et nomme celles qu’elle a utilisées, pour que vous puissiez les lire vous-même.

Quand ces pages ne couvrent pas la question, LabFlow le dit au lieu de deviner, et la question n’est pas comptée.

## Rédiger une procédure {/* #draft-a-procedure */}

Dans l’éditeur de procédures, sous **Rédiger avec l’IA**, décrivez la procédure en une ou deux phrases. *Rejeter les prélèvements hémolysés à la réception* suffit pour commencer. Le brouillon s’écrit dans l’éditeur et **n’est enregistré que lorsque vous l’enregistrez**.

**Réviser cette section** ne réécrit que le bloc où se trouve votre curseur.

Un brouillon est un point de départ. Une personne qui fait ce travail doit encore le lire, le corriger et le faire approuver comme toute autre version : voyez [documents et processus](./documents-and-workflow.md).

## Dicter une procédure {/* #speak-a-procedure */}

**Speak**, dans les pages de la base de connaissances, enregistre jusqu’à deux minutes. Dites les étapes dans l’ordre où elles se font. Vous voyez ensuite ce qui a été entendu et un brouillon proposé, puis vous choisissez **Ouvrir dans l’éditeur comme brouillon** ou **Abandonner**.

Dans un navigateur, vous voyez deux versions de vos paroles : celle du navigateur et celle du service de transcription. L’application Android ne montre que la seconde, car elle ne transcrit pas sur le téléphone.

L’enregistrement, ses transcriptions et le brouillon proposé sont supprimés au bout de 24 heures.

## Ce que comprend chaque formule {/* #what-each-plan-includes */}

Le quota appartient au laboratoire, pas à chaque personne, et repart à zéro chaque mois civil dans le fuseau horaire du laboratoire.

| Formule | Brouillons, révisions et brouillons Speak | Réponses sur LabFlow |
|---|---|---|
| Gratuite | 30 par mois | 100 par mois |
| Laboratoire unique | 150 par mois | 400 par mois |
| Multisite | 600 par mois | 1 500 par mois |
| Plateforme | 2 000 par mois | 5 000 par mois |

Une demande qui ne produit rien n’est pas comptée. Il arrive que l’IA soit en pause, et le panneau dit quand réessayer ; rien de ce que vous avez écrit n’est perdu.

## Qui reçoit quoi {/* #who-receives-what */}

| Entreprise | Ce qu’elle reçoit |
|---|---|
| **Anthropic** | Votre demande, le passage à réviser et le titre de la procédure, ou votre question avec au plus trois pages d’aide publiques |
| **OpenAI** | La même chose, uniquement pour les laboratoires avec une formule payante et uniquement quand Anthropic n’est pas disponible pour LabFlow |
| **Groq** | Le son d’un enregistrement Speak |
| **L’éditeur de votre navigateur** | Ce que vous dites en enregistrant dans un navigateur, selon ses propres conditions |

La [politique de confidentialité](https://labflow.aoneahsan.com/privacy-policy/) contient la liste complète.

**Suite :** [Documents et processus →](./documents-and-workflow.md)
