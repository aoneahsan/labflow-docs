---
slug: /user-guide/listing-and-my-lab
title: Listar um laboratório e a área Meu laboratório
description: "Como um laboratório se candidata ao diretório do LabFlow e como é analisado, e a área do proprietário: listagem, pessoas, pontos de coleta, catálogo e solicitações."
keywords:
  - listar um laboratório
  - diretório de laboratórios
  - proprietário de laboratório
  - análise da candidatura do laboratório
  - listagem pública do laboratório
  - solicitações de profissionais de saúde
image: /img/labflow-social-card.png
---

# Listar um laboratório e a área Meu laboratório

Um laboratório só aparece no diretório público, em `/laboratories`, depois que uma pessoa da equipe do LabFlow analisa a candidatura dele. **Ninguém publica uma listagem sozinho**, porque uma listagem é uma afirmação em que um profissional de saúde se apoia.

Esta página é para proprietários de laboratórios. A criação do espaço de trabalho em si está em [Criar um laboratório ou entrar em um](../getting-started/create-or-join-a-laboratory.md).

## A candidatura {/* #applying */}

**`/apply-lab-owner`**, em quatro etapas: *"Quatro etapas, e uma pessoa lê a quarta."*

| Etapa | O que você informa |
|---|---|
| **01 A organização** | Razão social, número de registro, cidade principal |
| **02 O que você faz** | Os setores que você opera na própria casa. O trabalho que você encaminha é declarado depois, exame por exame, no seu catálogo |
| **03 Comprovação** | O certificado de acreditação em PDF, JPG ou PNG, até 8 MB |
| **04 A nossa análise** | Uma pessoa da equipe do LabFlow analisa a candidatura |

Uma candidatura pode ficar pela metade; o rascunho é guardado até você enviá-la. **Nada é publicado até a análise ser aprovada, e uma candidatura rejeitada não publica nada.**

## Acompanhar a candidatura {/* #following-the-application */}

**`/lab-application/status`** mostra até onde ela chegou. Os desfechos são:

- **Aprovada**: *"O seu laboratório está listado."* A listagem começa como rascunho; nada fica público até você publicá-la.
- **Não aprovada**: o motivo de quem analisou é mostrado, e **Responder e reenviar** reabre a mesma candidatura com as suas respostas, para que uma recusa seja respondida e não recomeçada.
- **Retirada**: você a encerrou e pode enviar outra quando quiser.

O lado de quem analisa está em [Administração da plataforma](./platform-administration.md#the-review-queue).

## Meu laboratório {/* #my-lab */}

A área do proprietário, no menu dele, em **Meu laboratório** e **Solicitações**.

| Endereço | O que é |
|---|---|
| `/my-lab` | Solicitações que esperam há mais de um dia útil, exames do mês, quem pode liberar, visualizações da listagem |
| `/my-lab/profile` | A listagem pública: *"Tudo nesta página é uma promessa a um desconhecido."* Inclui uma prévia montada com os mesmos campos do cartão real do diretório |
| `/my-lab/staff` | Pessoas, com a função, a situação da identidade e a unidade de cada uma |
| `/my-lab/locations` | Pontos de coleta |
| `/my-lab/tests` | O catálogo como o diretório o lê, com um preço publicado opcional |
| `/my-lab/analytics` | Tempo do recebimento ao resultado e volume, e uma comparação com laboratórios semelhantes |
| `/my-lab/requests` · `/my-lab/requests/:requestId` | Solicitações enviadas ao seu laboratório |

As três listas são lidas pelo diretório público, então um item errado nelas está errado onde um profissional de saúde o vê.

**Visualizações da listagem** conta as visitas à sua listagem pública nos últimos 30 dias: uma vez por visitante por dia, nunca um membro do seu próprio laboratório e nunca um visitante automático. Nada sobre o visitante é guardado, só o dia e a contagem.

`/my-lab/analytics` não mostra nada até haver trabalho suficiente para medir: com menos de 30 resultados, um número é só ruído. A comparação com pares não mostra título quando há menos de cinco laboratórios semelhantes.

## Solicitações {/* #requests */}

Uma solicitação pergunta a um laboratório se ele pode aceitar este trabalho; não é um agendamento nem um orçamento. Ela vai para um só laboratório; enviar o mesmo trabalho a três são três solicitações.

- **Entradas** (`/my-lab/requests`): profissionais de saúde esperando uma resposta sua. Aceitar a solicitação de um profissional é o que permite que ele [faça pedidos a você](./clinician-portal.md#getting-a-laboratory-to-accept-your-orders).
- **Enviadas** (`/requests/new`, depois `/my-requests`): solicitações que você enviou a outros laboratórios. Não há nada a aceitar do seu lado; a página mostra se eles responderam e há quanto tempo você espera.

**Relacionado:** [Usuários e acesso](./users-and-access.md) · [Programa de indicação](./referral-programme.md)
