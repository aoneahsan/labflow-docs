---
sidebar_position: 7
slug: /developers/two-factor/
sidebar_label: "Dois fatores"
title: "Login em dois fatores e códigos de recuperação"
description: "Dois fatores no LabFlow: um código do autenticador depois do login, dez códigos de recuperação, lembrar o navegador por sete dias, e quem sempre digita o código."
keywords:
  - api do labflow
  - api de laboratório
image: /img/labflow-social-card.png
---

# Dois fatores

**Um código de seis dígitos de um aplicativo autenticador, depois do login.** A equipe liga em **Configurações → Segurança**; os pacientes, em **Acesso e aplicativos**.

## Códigos de recuperação {/* #recovery-codes */}

Depois de um código novo, o LabFlow cria dez códigos de recuperação e os mostra uma única vez. Cada um permite entrar uma vez sem o seu celular. Usar um deles envia um e-mail a você.

## Lembrar este navegador {/* #remember-this-browser */}

Na tela do código você pode marcar **Lembrar este navegador por 7 dias**; fica desligado se você não marcar. Um navegador lembrado nunca vale para assinar um laudo, para mostrar uma chave de novo nem para as páginas de administração.

## Quem precisa digitar um código {/* #who-must-enter-a-code */}

- **Administradores da plataforma:** em cada sessão, antes de qualquer página de administração.
- **Proprietários e gerentes de laboratório:** de novo, nas páginas de administração do laboratório.
- **Quem assina um laudo:** um código novo para cada assinatura (21 CFR Part 11).

## Perdeu o celular e os códigos? {/* #lost-your-phone-and-your-codes */}

Fale com o suporte do seu laboratório ou com o do LabFlow. Depois de duas verificações independentes, o suporte desliga os dois fatores, informa um número de atendimento, e o LabFlow envia um e-mail a você.
