---
sidebar_position: 23
slug: /user-guide/field-captures
title: Registros em campo e conciliação
description: "A tela de conciliação do LabFlow: um campo ausente e um que contradiz são achados diferentes, nada se resolve sozinho, e escolher um registro não edita nenhum."
keywords:
  - conciliação de amostras
  - cadeia de custódia
  - hora da coleta
  - registro em aparelho portátil
  - integridade dos dados clínicos
image: /img/labflow-social-card.png
---

# Registros em campo e conciliação

## Onde dois registros discordam {/* #where-two-records-disagree */}

**`/samples/field-captures`**: o que o aparelho de quem coletou registrou, comparado com o que o laboratório tem, campo por campo.

As amostras coletadas fora do laboratório chegam com um registro feito em um aparelho portátil. A maior parte coincide. Esta página é para a parte que não coincide.

## Ausente e diferente não são o mesmo achado {/* #absent-and-different-are-not-the-same-finding */}

Um campo que o aparelho nunca registrou é uma **lacuna**. Um campo que os dois lados registraram de forma diferente é uma **contradição**, e só um deles pode ser verdade. Juntá-los em uma única contagem de "divergências" esconderia qual dos dois você está vendo, e eles pedem ações opostas.

Por isso há três vereditos e nunca dois: coincide, difere e só em um dos lados.

O jejum é o caso mais claro. O laboratório não tem como descobrir depois se alguém tinha comido, então o lado dele nessa linha é vazio por natureza, e o celular faz a pergunta uma única vez, na porta, antes de encher o tubo. Se ninguém perguntou, o aparelho diz isso: **"não perguntado" não é "não"**, e registrar um "não" que nunca foi obtido seria pôr um fato clínico em um registro com base em um valor padrão.

## Nada se resolve sozinho {/* #nothing-resolves-itself */}

Não existe "aceitar tudo", nem "vale a última gravação", nem preferência automática pela cópia do laboratório.

Cada diferença é uma pessoa escolhendo qual registro é o verdadeiro e ficando registrada como quem escolheu, porque a hora da coleta, quem coletou e o estado de jejum são dados clínicos, e uma junção que ninguém assinou é um dado clínico pelo qual ninguém responde.

## Por que vinte e sete minutos importam {/* #why-twenty-seven-minutes-matters */}

A hora da coleta rege todas as janelas de estabilidade e todas as verificações delta. Vinte e sete minutos podem ser a diferença entre um potássio sérico dentro da janela e um fora dela, e a verificação delta do próximo resultado compara com um intervalo calculado a partir desse campo.

Não é um problema de formatação, e nunca se resolve ficando automaticamente com o valor mais recente.

## Decidir não muda nada além da resposta {/* #deciding-changes-nothing-except-the-answer */}

Escolher um lado registra uma **decisão**. Não edita nenhum dos dois registros.

O relato do aparelho fica exatamente como o aparelho o escreveu. A cadeia de custódia do laboratório continua só recebendo acréscimos, como deve ser: a pergunta feita quando um resultado é contestado não é "onde está", e sim "por onde passou, e quem esteve com ela". O que muda é que o valor em vigor agora tem uma resposta, com um nome ao lado, e é isso que as janelas de estabilidade e as verificações delta do laboratório leem.

Mudar de ideia substitui a decisão, em vez de somar uma segunda. Duas linhas contraditórias deixariam todos sem saber o que foi decidido.

A maioria desses registros começa em uma [visita domiciliar](./home-collection.md), e o lado com que são comparados é o [registro da amostra](./specimens.md). Perguntas que você quer ver respondidas sempre ficam melhor em [um formulário](./forms.md).
