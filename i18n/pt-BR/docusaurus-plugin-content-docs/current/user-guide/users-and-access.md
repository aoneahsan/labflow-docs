---
sidebar_position: 12
slug: /user-guide/users-and-access
title: Usuários e acesso
description: "Gerir as pessoas de um laboratório no LabFlow: dez funções, a liberação por setor, quem pode conceder o quê, retirar e restaurar o acesso e a trilha de vínculos."
keywords:
  - gestão de usuários
  - funções no laboratório
  - alcance de liberação
  - retirar acesso
  - trilha de auditoria de vínculos
  - convidar usuário
image: /img/labflow-social-card.png
---

# Usuários e acesso

**`/users`** lista as pessoas do laboratório. **`/users/new`** convida uma, **`/users/:userId`** mostra um vínculo e **`/users/:userId/edit`** o altera.

A página está disponível para o **proprietário ou o gerente do laboratório**. Ela não aparece no menu de mais ninguém, porque oferecer uma porta que responde "proibido" é pior do que não a oferecer.

## O vínculo é o registro {/* #the-membership-is-the-record */}

O acesso de uma pessoa a um laboratório **é** a linha do seu vínculo, que traz a função, o alcance de liberação, quem o concedeu e quando a pessoa esteve ativa pela última vez.

**Ela nunca é excluída.** O acesso é *retirado*: a linha fica, então cada resultado que a pessoa registrou ainda aponta para um registro que existe. Ao restaurar, voltam a função e o alcance de liberação.

O endereço usa uma referência imprimível (`u-1001`). **Nenhum nome, e-mail ou matrícula vai em um endereço do LabFlow.**

## As dez funções {/* #the-ten-roles */}

| Função | |
|---|---|
| **Técnico** | Na bancada. Registra e confere resultados o turno inteiro |
| **Técnico sênior** | Confere o trabalho de outras pessoas e cuida do conjunto de regras |
| **Patologista** | Libera os casos. Lê o paciente, não a lista de trabalho |
| **Flebotomista** | Longe da bancada a maior parte do dia. Só coleta e custódia |
| **Recepcionista** | O balcão de atendimento. Cadastra pessoas e recebe pagamentos |
| **Gerente do laboratório** | O único perfil cuja página inicial é de fato um painel |
| **Responsável pela qualidade** | Audita o laboratório. Lê tudo, não registra nada |
| **Assistente de faturamento** | Nunca toca em uma amostra. Só dinheiro e estoque |
| **Proprietário do laboratório** | Dono do laboratório na plataforma e da listagem pública. Um perfil do diretório |
| **Administrador da plataforma** | Em todos os laboratórios. O único perfil que não é da equipe de um laboratório |

**Quatro delas podem liberar um resultado**: técnico sênior, patologista, gerente do laboratório e responsável pela qualidade.

## Alcance de liberação {/* #release-scope */}

Junto da função fica o **alcance de liberação**: em quais setores do laboratório esta pessoa pode liberar. Ele usa o mesmo vocabulário de nove setores do assistente de configuração e da listagem pública.

Um alcance vazio significa **só registra**.

## Quem pode conceder o quê {/* #who-may-grant-what */}

É limitado, e imposto no servidor, não só oferecido pela tela:

- **`platform_admin` nunca é concedida aqui.**
- **`lab_owner` só por um proprietário do laboratório.**
- Com a regra de convite "qualquer usuário verificado", quem não é proprietário nem gerente só pode conceder a **função padrão dos convites** do laboratório.

As mesmas regras rodam no navegador (para oferecer) e na função do servidor (para recusar).

## Convites {/* #invitations */}

Um convite encontra ou cria a conta e envia o e-mail. **Um convite cujo e-mail não pôde ser enviado é removido**, para que não sobre um convite pela metade.

Ele é aceito entrando com aquele endereço e escolhendo o laboratório. Não há uma segunda tela de confirmação: o login já provou o endereço.

## A trilha de vínculos {/* #the-membership-trail */}

Cada mudança é acrescentada a uma trilha que nada consegue editar: `invited` · `accepted` · `signed_in` · `role_changed` · `scope_changed` · `scope_cleared` · `access_withdrawn` · `access_restored`.

Quem a escreve é um gatilho do banco de dados, então **todo** autor é registrado, não só os que passaram por esta página. Nenhuma função do lado do usuário pode inserir, alterar ou excluir uma linha nela.

Os eventos de identidade não são copiados para cá; são lidos do registro de [verificação de identidade](./profile-and-identity.md), a quem esse fato pertence.

A aba **Atividade** também lista os resultados que a pessoa registrou, conferiu, liberou ou retificou, com o número da amostra e nunca o valor. Abra o resultado para lê-lo.

Cada pessoa cuida do próprio nome, da foto e do documento de identidade no [seu perfil](./profile-and-identity.md), e as chaves que valem para todo o laboratório estão em [configurações](./settings.md).
