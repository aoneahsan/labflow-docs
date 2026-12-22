---
sidebar_position: 17
slug: /user-guide/inventory-and-equipment
title: Estoque e equipamentos
description: "Os cadastros de estoque e de analisadores do LabFlow: nenhuma quantidade armazenada, a situação lida da trilha de serviço e o que um lote vencido faz à liberação."
keywords:
  - estoque do laboratório
  - lote de reagente
  - estoque disponível
  - situação do analisador
  - calibração
  - manutenção preventiva
image: /img/labflow-social-card.png
---

# Estoque e equipamentos

## Não existe uma coluna `expired` {/* #there-is-no-expired-column */}

**`/inventory`**: lotes de reagentes e de controles, com o que resta de cada um.

O vencimento é **uma comparação entre uma data e hoje**, então é perguntado, não armazenado. Uma coluna seria uma segunda resposta a uma pergunta que a data já resolve, e estaria errada todo dia em que ninguém rodasse a tarefa que a atualiza.

**A quantidade disponível tem a mesma forma**: um `SUM` sobre uma trilha de movimentos que só recebe acréscimos, calculado e nunca armazenado. Entradas, saídas e ajustes são acrescentados; a quantidade é a soma deles.

> Uma quantidade armazenada mais uma trilha de movimentos são dois autores de um só número, e eles discordam na primeira vez em que um deles falha no meio do caminho.

## Um lote vencido não pode estabelecer controle {/* #an-expired-lot-cannot-establish-control */}

Isto é uma afirmação sobre a segurança do paciente, não sobre arrumação. Um controle feito com um lote vencido não estabelece que um analisador está sob controle, então **os resultados produzidos com esse lote não podem ser liberados**, e a trava de liberação impõe isso em vez de confiar que a página o diga.

## A situação de um analisador é um resumo, não um campo {/* #an-analysers-status-is-a-fold-not-a-field */}

**`/equipment`**: o cadastro de equipamentos.

A situação é **calculada a partir da trilha de serviço** e escrita por uma única função, por um gatilho. Ninguém a define diretamente, e nenhuma função do lado do usuário consegue:

- `calibration_verified` devolve um analisador ao uso;
- `taken_out_of_service` o retira;
- `preventive_service` não muda nada: um equipamento que passou por manutenção não está, por isso, verificado.

Este último é o caso interessante, e é por ele que este valor é uma **cópia com regras** e não um simples cálculo: a resposta depende da *ordem* do que aconteceu, e se filtra por ela, então ela é armazenada, mas só pelo resumo, nunca por quem chama.

> Uma cópia merece existir quando o valor tem regras, não só quando é calculado.

## Um analisador fora de uso também não pode estabelecer controle {/* #an-out-of-service-analyser-cannot-establish-control-either */}

A mesma regra do lote vencido, pelo mesmo motivo, imposta no mesmo lugar: resultados produzidos em um equipamento fora de uso não podem ser liberados.

Um analisador deste cadastro é aquele em que se registra uma [corrida de controle](./quality-control.md) e aquele que um exame cita no [catálogo](./test-catalogue.md).
