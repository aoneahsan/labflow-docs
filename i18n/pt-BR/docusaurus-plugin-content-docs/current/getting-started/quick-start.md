---
sidebar_position: 1
slug: /getting-started/quick-start
title: Criar uma conta
description: "Como entrar no LabFlow: login com Google sem senha, a escolha do laboratório em que você trabalha e o que aparece quando a conta ainda não tem laboratório."
keywords:
  - entrar no LabFlow
  - conta do LabFlow
  - login com Google
  - vínculo com o laboratório
  - primeiros passos no LabFlow
image: /img/labflow-social-card.png
---

# Criar uma conta

O LabFlow roda no navegador em **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)**; por esse caminho não há nada para instalar. O mesmo aplicativo também está [no Google Play para Android](./android-app.md).

## Não há senha {/* #there-is-no-password */}

**O LabFlow não guarda nenhuma senha própria.** O login é uma conta do Google, pelo Supabase, e nada mais. O seu laboratório associou um endereço específico do Google ao seu registro de usuário, e esse endereço é a sua chave.

Quatro consequências, todas de propósito:

1. **Uma senha que o LabFlow nunca recebe é uma senha que ele não pode vazar.** Não há tabela de credenciais, nem código de redefinição, nem migração de senhas.
2. **Retirar o acesso é uma ação em um só lugar, e vale na hora.** O laboratório remove a pessoa em `/users` e a porta se fecha: sem troca de senhas, sem login compartilhado na bancada, sem conta que continua viva porque ninguém se lembrou dela.
3. **A verificação em duas etapas é a do Google, e ela já vale.** Tudo o que a sua organização exige da conta (uma chave de segurança, uma confirmação em um celular gerenciado) é cobrado antes de se chegar ao LabFlow, sem que o LabFlow precise implementar nada.
4. **É um ponto único de dependência, e esse custo é real.** Um laboratório cuja equipe não tem contas do Google não pode usar o LabFlow, e uma falha no Google é uma falha na porta de entrada.

## Duas etapas: a conta, depois o laboratório {/* #two-steps-the-account-then-the-laboratory */}

O login em `/login` tem duas etapas.

**Etapa 1: a sua conta.** Continue com o Google. O LabFlow pede o seu nome, o seu endereço de e-mail e a sua foto de perfil. Nada mais.

**Etapa 2: o laboratório.** Uma conta do Google pode ter vínculos com vários laboratórios, então você escolhe aquele em que está trabalhando. **Não há uma opção padrão**, porque errar o palpite mostraria os dados de um laboratório a quem está trabalhando em outro. A sua função, e tudo o que você pode ver, vem do laboratório que você escolher.

Esse login é registrado como um evento, com a sua função **gravada na própria linha** em vez de consultada depois. Uma função lida na hora da consulta responde "o que esta pessoa pode fazer agora", que é a pergunta errada sobre algo que aconteceu em março.

## Cadastro {/* #registering */}

`/register` é a mesma etapa do Google para quem ainda não usou o LabFlow. Antes, ela reúne um pouco de contexto (o seu nome, a sua cidade, o seu cargo) e o leva adiante, para que o assistente de configuração já chegue preenchido.

Depois do cadastro, você chega a `/onboarding`. Veja [criar um laboratório ou entrar em um](./create-or-join-a-laboratory.md).

## Quando a conta funciona, mas o LabFlow diz que você não tem acesso {/* #when-the-account-works-but-labflow-says-you-have-no-access */}

Isso não é uma falha de autenticação. Significa que a conta com que você entrou não está na lista de usuários de nenhum laboratório: na maioria das vezes, um endereço pessoal usado no lugar do de trabalho, ou um registro que ainda não foi criado.

**Só o laboratório pode resolver**, e ali só um `lab_manager` ou um `lab_owner`. Ninguém no LabFlow pode dar acesso aos dados de um laboratório em nome dele; é a fronteira funcionando, não uma limitação do atendimento. A página `/forgot-password` cobre as três formas que isso toma: você não consegue entrar na conta do Google, não lembra qual conta usou, ou a conta está certa e não tem vínculo.

## Aceitar um convite {/* #accepting-an-invitation */}

Em um link de convite de paciente ou de profissional de saúde, entre com o endereço do Google para o qual o convite foi enviado. O LabFlow aceita o convite depois do login e abre o portal certo; nesse caminho não há laboratório para escolher. Quem é da equipe e escolhe um laboratório segue as duas etapas acima.

## Quando um laboratório retirou o seu acesso {/* #when-a-laboratory-has-withdrawn-your-access */}

Não há nada de errado com a sua conta. O login deu certo e os seus outros vínculos continuam iguais; alguém daquele laboratório tirou você da lista de usuários, o que fecha só aquela porta e não mexe em mais nada. Só aquele laboratório pode restaurar.

O acesso é **retirado, nunca excluído**: cada resultado que você registrou ainda aponta para um registro que existe. Ao restaurar, voltam a sua função e o seu alcance de liberação.

## Quando um laboratório está suspenso, ou o LabFlow está em manutenção {/* #when-a-laboratory-is-suspended-or-labflow-is-under-maintenance */}

Um laboratório que a equipe do LabFlow suspendeu continua na lista do login, mas não pode ser aberto: *"O LabFlow suspendeu este laboratório; nada nele foi excluído, e quem deve ser procurado é o proprietário."*

Enquanto o modo de manutenção está ligado, todos, menos os administradores da plataforma, veem a tela de manutenção em `/maintenance`, com o motivo e, quando informada, a previsão de retorno do LabFlow.

**A seguir:** [Criar um laboratório ou entrar em um →](./create-or-join-a-laboratory.md)
