---
sidebar_position: 6
slug: /user-guide/specimens
title: Amostras e cadeia de custódia
description: "Como o LabFlow acompanha um tubo: seis situações da amostra, sete eventos de custódia, uma situação lida da trilha em vez de digitada, e as rotas de coleta."
keywords:
  - cadeia de custódia
  - rastreio de amostras
  - situação da amostra
  - trilha de custódia
  - rejeição de amostra
  - rota de coleta
image: /img/labflow-social-card.png
---

# Amostras e cadeia de custódia

**`/samples`**: *todos os tubos que o laboratório guarda, e onde cada um está agora*. **`/samples/:accession`** é uma amostra.

O endereço traz o **número da amostra**, não um identificador interno. É de propósito: esse número não é um nome nem uma data de nascimento, e é o único identificador que uma pessoa com o tubo na mão consegue de fato digitar.

## Um pedido, mais de um tubo {/* #one-order-more-than-one-tube */}

Os tubos coletados para um pedido são **amostras separadas, com números separados, custódia separada e desfechos separados.** Um pode ser rejeitado enquanto se trabalha com o outro. Juntá-los em um só registro é o que torna um sistema de laboratório incapaz de expressar metade de um dia real.

## A trilha de custódia {/* #the-custody-trail */}

Cada mão por onde uma amostra passa é uma linha: quem, quando, onde e em que condição ela estava. É esse registro que uma investigação lê seis meses depois, quando um resultado é questionado, e é por isso que **uma amostra rejeitada traz um motivo, e não só uma situação**.

A trilha **só recebe acréscimos**. Nada nela é editado, e nada é removido.

### Sete tipos de evento {/* #seven-event-kinds */}

| Tipo | Muda a situação? |
|---|---|
| `collected` | Sim |
| `received` | Sim |
| `stored` | Sim |
| `rejected` | Sim |
| `discarded` | Sim |
| `in_transit` | **Não**: uma observação sobre onde ela está |
| `temperature_excursion` | **Não**: uma observação sobre a condição dela |

Um desvio de temperatura registrado tarde é registrado, **não sobrescrito**. O LabFlow registra que houve um desvio e quem ou o que o informou; ele não lê a sua geladeira.

### Seis situações {/* #six-statuses */}

`expected` · `collected` · `received` · `stored` · `rejected` · `discarded`

`expected` é a situação de uma amostra que ainda não tem eventos. As outras cinco vêm, cada uma, do evento de mesmo nome.

:::info[A situação não é um campo que se possa editar]
**A situação de uma amostra é uma cópia da última linha de custódia, e nenhuma função tem permissão para escrevê-la diretamente.** Ela é recalculada a partir da trilha inteira a cada evento acrescentado. É o que impede que a situação e a trilha discordem, inclusive no caso de uma amostra recusada, que não pode deixar de estar rejeitada só porque alguém a leu em uma bancada.
:::

## Rotas de coleta {/* #collection-runs */}

**`/samples/collections`**: *os circuitos que trazem as amostras*. Uma rota está em `scheduled`, `running` ou `complete`; cada parada está em `pending`, `en route` ou `done`.

Este é o **quadro** das coletas. O planejamento da rota e a otimização ficam em [coleta domiciliar](./home-collection.md); a conferência do que foi registrado na rua fica em [registros em campo](./field-captures.md).

A trilha desta página também é o que [os registros da cadeia de custódia](../architecture/records-and-trails.md) descrevem do ponto de vista do banco de dados.

**A seguir:** [Registro de amostras e bancada →](./accessioning.md)
