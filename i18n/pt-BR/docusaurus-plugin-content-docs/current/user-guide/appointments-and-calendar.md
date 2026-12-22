---
sidebar_position: 21
slug: /user-guide/appointments-and-calendar
title: Agendamentos e agenda
description: "A agenda do LabFlow: por que os atrasados têm um grupo próprio, por que os horários são calculados na hora, e por que chegar e ser atendido são fatos separados."
keywords:
  - agendamentos do laboratório
  - agendamento de coleta
  - agenda de atendimentos
  - modelo de disponibilidade
  - reserva de horário
image: /img/labflow-social-card.png
---

# Agendamentos e agenda

## Os atrasados têm um grupo próprio, não uma ordem {/* #overdue-is-its-own-bucket-not-a-sort-order */}

**`/appointments`**: todos os agendamentos, em quatro grupos: atrasados, hoje, próximos e passados.

Um agendamento cujo horário passou sem que ninguém o marcasse como atendido, cancelado ou faltou não é "um próximo mais antigo". É uma decisão que alguém está devendo. Misturado a uma lista ordenada por data, ele some no fim dela, e é assim que uma falta vira uma lacuna sem explicação no registro de um paciente.

O grupo é calculado no banco de dados, no fuso horário do seu laboratório, pelo relógio do banco. Um navegador que fizesse essa conta sozinho teria uma segunda definição de "hoje", e as duas discordam à meia-noite para qualquer pessoa que não esteja onde está o servidor.

## Cada passagem é uma linha, e uma delas não muda nada {/* #every-transition-is-a-row-and-one-of-them-moves-nothing */}

Uma situação nunca é sobrescrita. Confirmar um agendamento, registrar a chegada, iniciar, concluir, cancelar ou marcar uma falta acrescentam, cada um, uma linha, porque *"quando isto virou uma falta, e quem decidiu"* é uma pergunta que alguém acaba fazendo.

**Chegar e começar são dois fatos diferentes.** Chegar ao balcão e ser chamado acontecem com minutos de diferença, e em geral com pessoas diferentes. Por isso a chegada é registrada com quem a anotou, e não muda nada: o agendamento continua agendado até alguém iniciá-lo. Um vocabulário que juntasse os dois perderia justamente o que um recepcionista registra.

Só são oferecidas as passagens que fazem sentido. Um agendamento concluído não mostra nenhum controle, em vez de mostrar controles apagados, e o banco de dados recusa uma passagem impossível de qualquer jeito, porque o cuidado da página é uma cortesia, não uma fronteira.

## Um horário é calculado, nunca armazenado {/* #a-slot-is-computed-never-stored */}

**`/calendar`**: o mês em grade, com uma visão da semana e uma do dia ao lado.

O que o LabFlow armazena é um modelo semanal de funcionamento mais exceções com data. Os horários livres são calculados quando você os pede: abre-se o modelo, tiram-se as exceções, tira-se o que já está reservado e descarta-se o que já começou.

Uma tabela de horários prontos precisa ser gerada para a frente eternamente, refeita toda vez que o funcionamento muda e conciliada com agendamentos que já apontam para as linhas antigas. Ninguém deveria precisar pensar nesse trabalho, então o LabFlow não o cria.

## Sete colunas em qualquer largura {/* #seven-columns-at-every-width */}

Espremer um mês em uma coluna produz uma lista, não um calendário. Onde uma tela estreita precisa de uma lista, ela recebe a **visão do dia**, que é outra visão e diz isso. A grade do mês rola para os lados. Uma grade que em silêncio vira outra coisa é o que faz as pessoas deixarem de confiar em um controle.

## Duas pessoas, uma cadeira {/* #two-people-one-chair */}

Dois recepcionistas podem escolher o mesmo horário no mesmo segundo. A reserva é decidida dentro de uma transação, então exatamente um deles a consegue, e o outro é avisado na hora e recebe a oferta do próximo horário. A verificação no navegador é uma cortesia; nunca é ela que impede uma reserva dupla.
