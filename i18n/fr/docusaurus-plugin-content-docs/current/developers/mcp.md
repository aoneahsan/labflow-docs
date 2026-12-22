---
sidebar_position: 4
slug: /developers/mcp/
title: "Connecter un assistant IA (MCP)"
description: "Connecter Claude, ChatGPT, Claude Code ou Cursor à LabFlow par MCP : en lecture seule, après votre accord sur LabFlow, et chaque patient ne montre que le sien."
keywords:
  - api labflow
  - api de laboratoire
image: /img/labflow-social-card.png
---

# Connecter un assistant IA (MCP)

**Un assistant peut lire ce que vous lui permettez, et rien de plus.** Un patient peut demander *« qu’est-ce qui a changé entre mes deux derniers comptes rendus ? »* ; un responsable de laboratoire, *« quels automates doivent être étalonnés ce mois-ci ? »*. L’assistant ne peut jamais rien changer dans LabFlow, et celui du personnel ne voit jamais qui est un patient.

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

L’adresse se trouve aussi dans **Connexion et applications** (patients) et dans **Paramètres → Applications et assistants** (personnel), avec un bouton pour la copier. Vous ne collez jamais de clé dans un assistant.

## Claude {/* #claude */}

1. **Settings → Connectors → Add custom connector**, nommez-le LabFlow et collez l’adresse.
2. Appuyez sur **Connect**, connectez-vous à LabFlow, cochez ce qu’il peut lire et donnez votre accord.

## ChatGPT {/* #chatgpt */}

1. **Settings → Apps and connectors**, activez le mode développeur sous **Advanced**, puis **Create**.
2. Nommez-le LabFlow, collez l’adresse, puis donnez votre accord sur la page de LabFlow.

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

Lancez ensuite `/mcp` et choisissez **labflow** pour vous connecter.

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## Ce que montre la page d’accord {/* #what-the-approval-page-shows */}

Le nom de l’application, l’adresse à laquelle elle revient (affichée en grand), votre compte, et ce qu’elle peut lire, avec les mêmes groupes que pour une [clé d’accès](./authentication.md#scopes). Si le second facteur est activé, vous saisissez d’abord un code.

## Déconnecter {/* #disconnect */}

**Retirer**, sous Applications connectées, coupe l’assistant aussitôt, même au milieu d’une conversation.
