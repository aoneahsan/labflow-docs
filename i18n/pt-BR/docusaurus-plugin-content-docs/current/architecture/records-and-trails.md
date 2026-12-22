---
sidebar_position: 3
slug: /architecture/records-and-trails
title: Registros e trilhas
description: "As regras de registro do LabFlow: um só autor por valor, valores tirados de trilhas, uma só função para a situação dos resultados, e retificações em novas versões."
keywords:
  - trilha de auditoria só com acréscimos
  - um só autor por valor
  - modelo de situação do resultado
  - versões de resultados
  - resultado retificado
  - integridade dos dados
image: /img/labflow-social-card.png
---

# Registros e trilhas

Três regras decidem como o LabFlow armazena tudo o que importa. Cada uma existe porque a falta dela foi medida no aplicativo que este substitui.

## Um só autor por valor {/* #one-writer-per-value */}

**Tudo o que é calculado é gravado por exatamente um caminho, e nenhuma função do lado do usuário pode gravá-lo diretamente.**

O caso mais claro é a situação de uma amostra. Ela é uma cópia da última linha de custódia, e **nenhuma função tem permissão para alterá-la**: é recalculada a partir da trilha inteira, por uma única função, sempre que um evento é acrescentado. É isso que impede que a situação e a trilha discordem.

A regra que vem daí é menos óbvia, e é a que costuma ser esquecida: **a restrição mora no cálculo, não em quem chama.** Recusar um acréscimo ilegal na tela que o faz conserta o caminho que uma pessoa percorre; não faz nada pelos outros caminhos. Uma regra imposta só onde uma pessoa a vê não é uma regra que os dados tenham.

## As trilhas recebem acréscimos, nunca edições {/* #trails-are-appended-never-edited */}

| Trilha | O que registra |
|---|---|
| **Custódia** | Cada mão por que uma amostra passou: quem, quando, onde, em que condição |
| **Eventos de vínculo** | Convite, aceite, login, mudança de função, alcance alterado ou limpo, acesso retirado ou restaurado |
| **Eventos de resultado** | Registro, passagem de situação, retificação e cada regra que disparou |
| **Eventos de autenticação** | Logins e alertas de segurança, **gravados só pelo servidor** |

Nada edita uma linha em nenhuma delas, e nenhuma função do lado do usuário tem permissão de inserir, alterar ou excluir nelas. A trilha de vínculos é gravada por um **gatilho do banco de dados**, então todo autor é registrado, e não só os que passaram pela página.

A trilha de autenticação é só do servidor, de propósito: o alerta de aparelho novo é decidido a partir dessas linhas, e um navegador que pudesse gravar o próprio histórico de aparelhos poderia calar o alerta que avisava sobre ele.

Cada linha também **grava a função que valia quando foi escrita**, em vez de deixá-la para ser consultada depois. Uma função lida no momento da consulta responde "o que esta pessoa pode fazer agora", que é a pergunta errada sobre algo que aconteceu em março.

## O modelo de situação do resultado {/* #the-result-status-model */}

Um enum, **uma função de passagem, um só autor**. Nenhuma função do lado do usuário tem permissão de inserir, alterar ou excluir resultados: toda mudança passa pela função, que é onde de fato moram as regras sobre quem pode liberar e em quais setores.

Quando isso não é feito, é o que de mais grave dá errado em um sistema de laboratório. No aplicativo que o LabFlow substitui, a situação de um resultado tinha **três autores usando dois vocabulários**, um deles uma alteração direta feita por uma página, e o campo que decide se um resultado pode chegar a um profissional de saúde era o que quer que o último deles tivesse gravado.

### Uma retificação é uma nova versão {/* #an-amendment-is-a-new-version */}

Não existe uma situação `amended`, e não vai existir.

Um resultado corrigido é uma **nova linha, na versão seguinte**, que aponta para a linha que ela substitui. A linha substituída **continua liberada e continua verdadeira para o momento em que foi liberada**: é o valor com base no qual um profissional agiu, e é o que uma investigação pede. Marcar a linha antiga como "retificada" destruiria exatamente isso.

Toda versão acima da primeira exige um motivo, e o banco de dados impõe isso. Um índice único garante que haja, a todo momento, exatamente uma versão atual de cada exame pedido.

## Nada é excluído {/* #nothing-is-deleted */}

Um vínculo retirado, uma amostra rejeitada, um exame aposentado, um registro de paciente unificado e um resultado substituído continuam todos existindo. Cada um é citado por algo que um laboratório pode um dia precisar explicar, e um registro que some é um laboratório que não consegue explicá-lo.

Você pode ver essas regras funcionando na [trilha de custódia de uma amostra](../user-guide/specimens.md) e em um [resultado retificado](../user-guide/result-review-and-release.md).
