---
sidebar_position: 7
slug: /user-guide/accessioning
title: Registro de amostras e bancada
description: "Receber uma entrega no LabFlow: um número por tubo, o formato do número da amostra com o dígito verificador, e a leitura de vários tubos em uma bancada."
keywords:
  - registro de amostras
  - número da amostra
  - dígito verificador
  - recebimento de amostras
  - leitura na bancada
image: /img/labflow-social-card.png
---

# Registro de amostras e bancada

## Receber uma entrega {/* #receiving-a-delivery */}

**`/samples/register`**: *receba uma entrega, um número por tubo*.

O registro é o momento em que o laboratório assume a responsabilidade por uma amostra. Ele acrescenta um evento de custódia `received`, e é o ponto a partir do qual se mede o tempo de entrega.

**Um número por tubo.** Dois tubos de um mesmo pedido recebem dois números, porque a partir daqui têm custódia separada e podem ter desfechos separados.

### O número da amostra {/* #the-accession-number */}

O formato é `A-YY-NNNNNNN-C`: o ano da emissão, uma sequência de sete dígitos mantida **por laboratório** e um **dígito verificador**.

Dois fatos sobre ele são essenciais:

- **O número é criado pelo banco de dados, nunca pelo navegador.** Dois técnicos que recebem no mesmo segundo não podem produzir o mesmo número.
- **O dígito verificador está ali para os erros de digitação.** Ele existe para que um número errado seja pego na hora de digitar, e não descoberto quando um resultado cai no paciente errado. O mesmo algoritmo o cria e o confere quando é lido.

Um número que este laboratório não tem não corresponde a nada. **Nada é inventado para preencher a lacuna**: nenhuma correspondência parcial, nenhum palpite aproximado.

## Ler tubos em uma bancada {/* #scanning-onto-a-bench */}

**`/samples/scan`**: *leia os tubos na bancada*.

A sessão começa vazia, e o registro mostra **os mais novos primeiro**, porque um técnico olha para o topo de uma lista, e não para o fim. Um tubo que já está em outra bancada é informado como tal, em vez de ser movido em silêncio.

Uma amostra rejeitada não pode ser lida de volta em uma bancada como se nada tivesse acontecido. A recusa está no banco de dados, não só na tela que pergunta.

**A seguir:** [Etiquetas e códigos de barras →](./labels.md)
