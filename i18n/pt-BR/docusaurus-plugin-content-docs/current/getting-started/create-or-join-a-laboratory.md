---
sidebar_position: 2
slug: /getting-started/create-or-join-a-laboratory
title: Criar um laboratório ou entrar em um
description: "O assistente do LabFlow: cinco etapas para criar um laboratório, com setores, acreditação e convites a colegas, e a regra para um nome já usado."
keywords:
  - configuração inicial do LabFlow
  - criar um laboratório
  - assistente de configuração do laboratório
  - setores do laboratório
  - certificado de acreditação
  - convidar colegas
image: /img/labflow-social-card.png
---

# Criar um laboratório ou entrar em um

Tudo dentro do LabFlow pertence a um laboratório. Uma conta sem vínculo ativo é levada a **`/onboarding`** a partir de qualquer rota interna, porque não há outro lugar em que ela possa ser útil.

Qualquer pessoa que tenha entrado na sua conta pode abrir o assistente.

## As cinco etapas {/* #the-five-steps */}

`/onboarding` leva a etapa no endereço (`?step=`), então uma configuração pela metade sobrevive a uma atualização da página. `/onboarding/setup-laboratory` é o mesmo assistente, aberto na etapa do laboratório.

| Etapa | O que ela pergunta |
|---|---|
| **Os seus dados** | Nome, sobrenome, o endereço do login, um telefone direto |
| **O laboratório** | O nome, a cidade e a acreditação: CAP, um programa nacional ou regional, ou nenhuma declarada. Um programa pede um número de certificado, uma data de validade e, se você quiser, o próprio certificado |
| **Setores** | Quais setores de fato funcionam aqui |
| **Colegas** | Os endereços do Google com que eles entram, para que os convites saiam junto com o laboratório |
| **Revisão** | Tudo, antes de qualquer coisa ser criada |

A etapa de revisão existe porque o assistente inteiro é **uma única gravação**. Nada é criado até você terminar, e então o laboratório, as configurações, os setores, o seu vínculo de proprietário, o seu perfil e o rascunho da listagem pública são criados **em uma única transação**: tudo, ou nada.

## A regra do nome já usado {/* #the-taken-name-rule */}

O nome de um laboratório é recusado quando uma listagem **publicada** já o usa, ou quando o mesmo nome já existe **na mesma cidade**. Dois laboratórios chamados "Laboratório Central" em duas cidades diferentes são permitidos; dois na mesma cidade, não.

A verificação roda **antes do envio de qualquer arquivo**, então um nome recusado nunca custa um envio.

## Os setores usam um só vocabulário {/* #departments-are-one-vocabulary */}

Os setores que você marca são as mesmas nove palavras usadas em todo o produto: na sua listagem pública e como o **alcance de liberação** dado a cada colega em `/users`. Um só vocabulário, para que a permissão de um técnico para liberar hematologia signifique o mesmo que a declaração do laboratório de que faz hematologia.

## O fuso horário {/* #the-time-zone */}

O assistente deduz o fuso horário da cidade que você informou e, na falta dele, usa o do aparelho. Ele **aparece no campo**, nunca um UTC silencioso, e vira a configuração do laboratório.

## Convidar colegas {/* #inviting-colleagues */}

Os convites são enviados junto com a criação do laboratório. **Um convite cujo e-mail não pôde ser enviado é removido**, para que não sobre um convite pela metade; a página diz quais endereços receberam. Um convite que falha não desfaz o laboratório.

Os colegas aceitam entrando com o endereço convidado e escolhendo o laboratório. Outros podem ser adicionados depois: veja [usuários e acesso](../user-guide/users-and-access.md).

## O certificado de acreditação {/* #the-accreditation-certificate */}

Se você anexar um, ele é enviado como **objeto privado**. O identificador de armazenamento não pode ser lido pelo navegador de jeito nenhum, a mesma regra que protege os [documentos de identidade](../user-guide/profile-and-identity.md).

## O que o assistente não faz {/* #what-the-wizard-does-not-do */}

Ele cria o laboratório, as pessoas e o rascunho da listagem. Ele **não** carrega um catálogo de exames, intervalos de referência ou limites de valores críticos: isso é seu para configurar, e o assistente diz isso no final em vez de fingir o contrário. O LabFlow não traz um catálogo nacional de exames nem intervalos de referência clínicos prontos; entregar qualquer um dos dois seria entregar as decisões clínicas de outra pessoa como se fossem o seu padrão.

Comece pelo [catálogo de exames](../user-guide/test-catalogue.md).

Os novos colegas podem [fazer o tour de cada página](./tours-and-walkthrough.md) na primeira vez que entram. Um laboratório que vem de outro sistema deveria ler antes [o que pode e o que não pode ser levado para o LabFlow](../compare/index.md).

**A seguir:** [Como se orientar →](./finding-your-way-around.md)
