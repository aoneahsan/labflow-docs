---
slug: westgard-rules-explained
title: As regras de Westgard no controle de qualidade clínico
authors: [labflow-team]
topics: [quality-control, lims, healthcare]
description: "As seis regras de Westgard básicas, de 1-2s a 10-x: o que cada uma detecta, como combiná-las, por que 1-2s avisa e não rejeita, e o gráfico de Levey-Jennings."
keywords:
  - regras de Westgard
  - regra 1-3s
  - regra 2-2s
  - regra R-4s
  - regra 4-1s
  - regra 10-x
  - gráfico de Levey-Jennings
  - regras múltiplas de controle de qualidade
  - controle de qualidade no laboratório
---

**As regras de Westgard são os padrões estatísticos com que um laboratório clínico decide se uma corrida de controle de qualidade está sob controle ou fora de controle.** Publicadas pela primeira vez por James Westgard na *Clinical Chemistry* em 1981, as seis regras básicas (`1-2s`, `1-3s`, `2-2s`, `R-4s`, `4-1s`, `10-x`) se combinam em conjuntos de regras múltiplas que apanham erros analíticos aleatórios e sistemáticos com uma taxa baixa de falsa rejeição. Este artigo é uma referência de trabalho: a condição exata que dispara cada regra, a interpretação clínica, por que `1-2s` é um aviso e não uma rejeição, o conjunto canônico e como ler um gráfico de Levey-Jennings, que mostra tudo junto. É uma introdução independente, para quem precisa das regras, seja qual for o produto.

:::note[Esta é uma introdução]
Este artigo explica as regras de Westgard em geral. Como o LabFlow as aplica (uma violação barra a liberação dos resultados de pacientes daquela corrida) está em [controle de qualidade](/docs/user-guide/quality-control).
:::

{/* truncate */}

---

## Primeiro, o vocabulário {/* #the-vocabulary-first */}

Uma medição de controle é uma única leitura de um material de controle, uma substância fabricada cuja concentração-alvo é conhecida. O laboratório passa o controle pelo analisador do mesmo jeito que uma amostra de paciente, marca o valor medido em um gráfico de Levey-Jennings e confere as regras. O vocabulário:

| Termo | Significado |
|---|---|
| **Material de controle** | Um líquido (ou liofilizado) comprado, com uma concentração-alvo conhecida de um analito (por exemplo, glicose a 60 mg/dL) |
| **Nível de controle** | Um controle específico em uma concentração específica. Um laboratório costuma usar dois ou três níveis por analito (baixo, normal, alto) |
| **Lote de controle** | Uma partida fabricada de um material de controle, com número de lote, vencimento e média / DP determinados pelo fabricante |
| **Média** | O valor médio medido para este lote neste analisador ao longo de muitas corridas de controle |
| **DP (desvio padrão)** | Uma medida de quão espalhadas estão as medições em torno da média |
| **Escore z** | `(measured − mean) / SD`: a quantos desvios padrão da média está a medição atual |
| **Sob controle** | A corrida atual está dentro do esperado pela estatística; os laudos de pacientes seguem |
| **Fora de controle** | A corrida atual viola uma regra de rejeição; os laudos de pacientes ficam bloqueados até a ação corretiva |
| **Gráfico de Levey-Jennings** | Um gráfico de pontos das medições de controle ao longo do tempo, com faixas horizontais em ±1 DP, ±2 DP, ±3 DP |

A média e o DP vêm de uma de duas fontes. O fabricante envia um valor determinado com cada lote (a média de muitos laboratórios); o laboratório também calcula a sua própria média / DP depois de 20 medições. Os valores próprios costumam ser mais estreitos do que os do fabricante, que refletem uma população mais ampla; o laboratório usa os próprios assim que os tem.

---

## As seis regras básicas {/* #the-six-base-rules */}

O nome de cada regra diz o que a dispara: "quantas medições seguidas, a quantos DP da média, de que lado".

### 1-2s: o aviso, não a rejeição {/* #1-2s--the-warning-not-the-rejection */}

**Dispara quando:** 1 medição está a mais de 2 DP da média (de qualquer lado).

**Veredito:** Aviso. Não é, sozinha, uma regra de rejeição.

**Por que um aviso:** Cerca de 5% das medições sob controle caem naturalmente fora de ±2 DP por acaso (a área de uma distribuição normal além de ±2 DP é de aproximadamente 4,55%). Tratar toda 1-2s como rejeição produz uma taxa de falsa rejeição de 5%, alta demais para um fluxo de rotina. O artigo original de Westgard, de 1981, alertava especificamente contra o uso isolado da 1-2s.

**Como usá-la:** Use a 1-2s como o **gatilho** que leva à avaliação das regras mais rígidas. Se `1-2s` dispara em uma medição, o sistema avalia `1-3s`, `2-2s`, `R-4s`, `4-1s`, `10-x` em sequência. Se nenhuma dispara, a corrida está sob controle, com um aviso 1-2s registrado. Se alguma dispara, a corrida está fora de controle.

### 1-3s: a que apanha o erro aleatório {/* #1-3s--the-random-error-catcher */}

**Dispara quando:** 1 medição está a mais de 3 DP da média (de qualquer lado).

**Veredito:** Rejeitar.

**Interpretação clínica:** Uma medição a mais de 3 DP tem uma probabilidade natural de cerca de 0,27% (a área de uma distribuição normal além de ±3 DP, somados os dois lados). Uma 1-3s em uma corrida realmente sob controle é rara; em geral indica um único erro aleatório: uma amostra mal manipulada, um erro de pipetagem, uma falha pontual do analisador. Veja a manutenção mais recente ou a troca de operador; repita o controle.

### 2-2s: a que apanha o desvio sistemático {/* #2-2s--the-systematic-shift-catcher */}

**Dispara quando:** 2 medições seguidas (no mesmo nível ou na grade de corridas do laboratório, veja abaixo) estão a mais de 2 DP da média **do mesmo lado**.

**Veredito:** Rejeitar.

**Interpretação clínica:** Duas medições seguidas, ambas a mais de 2 DP do mesmo lado, raramente acontecem por acaso (probabilidade de cerca de 0,1%). Em geral isso indica um desvio sistemático: um lote novo de reagente precisa de recalibração, a calibração do analisador se deslocou, a temperatura de um equipamento está errada. A correção é recalibrar ou trocar o lote de reagente e repetir o controle.

A condição "do mesmo lado" é a chave. Duas medições em +2,1 DP e -2,1 DP não disparam a 2-2s; disparariam a R-4s (imprecisão maior por erro aleatório). É a direção constante que faz da 2-2s um sinal sistemático.

### R-4s: a que apanha a imprecisão aleatória {/* #r-4s--the-random-imprecision-catcher */}

**Dispara quando:** Na mesma corrida de controle (ou em corridas seguidas no mesmo analisador + analito), 2 medições diferem em mais de 4 DP: uma acima de +2 DP e uma abaixo de −2 DP.

**Veredito:** Rejeitar.

**Interpretação clínica:** Erro aleatório maior: o analisador ficou impreciso. Causas comuns: uma pipeta está travando, um reagente está parcialmente vencido, a sonda de amostragem está contaminada. A correção é uma intervenção no equipamento (limpar / trocar / recalibrar), seguida de um novo controle.

### 4-1s: a que apanha o desvio sistemático menor {/* #4-1s--the-smaller-systematic-shift-catcher */}

**Dispara quando:** 4 medições seguidas estão a mais de 1 DP da média **do mesmo lado**.

**Veredito:** Rejeitar.

**Interpretação clínica:** Como a 2-2s, mas com desvios individuais menores e um padrão mais longo. Um desvio sistemático persistente, porém leve: muitas vezes uma recalibração ou uma troca de lote de reagente percebida antes de virar uma 2-2s. A mesma correção da 2-2s.

### 10-x: a que apanha o deslocamento longo {/* #10-x--the-long-drift-catcher */}

**Dispara quando:** 10 medições seguidas estão do mesmo lado da média (por mais perto que estejam dela).

**Veredito:** Rejeitar.

**Interpretação clínica:** Um deslocamento sistemático de longa duração: o analisador se afastou aos poucos do alvo. Causa comum: a degradação lenta de um reagente (um frasco aberto há tempo demais), uma calibração que se desloca aos poucos, uma tendência na temperatura. A correção é uma nova calibração seguida de um novo controle. A 10-x é sensível a deslocamentos leves que as outras regras não veem.

Alguns laboratórios usam 8-x ou 12-x em vez de 10-x; o número exato é um parâmetro configurável na maioria dos LIMS. O princípio é o mesmo.

---

## O conjunto canônico de regras múltiplas {/* #the-canonical-multi-rule-set */}

A recomendação canônica de Westgard, ainda a mais usada em 2026:

> **`1-2s` como aviso → se disparar, avaliar `1-3s` / `2-2s` / `R-4s` / `4-1s` / `10-x` em sequência. Rejeitar na primeira que disparar. Se nenhuma, sob controle com um aviso 1-2s registrado.**

A ordem da avaliação importa. As regras mais rígidas (`1-3s`) vêm primeiro; as mais sutis (`10-x`), por último. Uma 1-3s na medição atual é uma rejeição, quer a 4-1s também dispare ou não: o sistema para na primeira regra que dispara.

Em um fluxograma:

```text
new measurement
  ↓
| is 1-2s tripped? |
  ↓ no             ↓ yes
 in-control       check 1-3s
                  ↓ no
                  check 2-2s
                  ↓ no
                  check R-4s
                  ↓ no
                  check 4-1s
                  ↓ no
                  check 10-x
                  ↓ no
                  in-control with 1-2s warning logged
```

As regras que precisam de mais de 1 medição (`2-2s`, `R-4s`, `4-1s`, `10-x`) consideram a corrida atual mais as N−1 corridas sob controle mais recentes no **mesmo analito + mesmo analisador + mesmo nível**. A condição "mesmo analisador" importa em um laboratório com vários equipamentos: uma tendência 10-x no Cobas-A não deve bloquear os laudos do Cobas-B, porque os equipamentos são independentes.

---

## Como ler um gráfico de Levey-Jennings {/* #how-to-read-a-levey-jennings-chart */}

Um gráfico de Levey-Jennings (LJ) mostra as medições de controle de um só analito × nível ao longo do tempo. O eixo X é o número da corrida ou o horário; o eixo Y é o valor medido. Três faixas horizontais marcam as linhas de DP:

```
       value
         |
  +3 SD ─┼───────────────────────  reject band (1-3s)
         |
  +2 SD ─┼───────────────────────  warning band (1-2s)
         |
  +1 SD ─┼───────────────────────
         |
   mean  ┼━━━━━━━━━━━━━━━━━━━━━━━  target
         |
  -1 SD ─┼───────────────────────
         |
  -2 SD ─┼───────────────────────  warning band (1-2s)
         |
  -3 SD ─┼───────────────────────  reject band (1-3s)
         |
         └───────────────────────────────────── time / run
```

Cada medição de controle é um ponto no gráfico. Os padrões a procurar:

- **Um único ponto acima de +3 DP ou abaixo de -3 DP**: rejeição 1-3s.
- **Dois pontos seguidos, ambos acima de +2 DP (ou ambos abaixo de -2 DP)**: rejeição 2-2s.
- **Um ponto acima de +2 DP e o seguinte abaixo de -2 DP**: rejeição R-4s.
- **Quatro pontos seguidos acima de +1 DP (ou abaixo de -1 DP)**: rejeição 4-1s.
- **Dez pontos seguidos, todos acima da média (ou todos abaixo)**: rejeição 10-x.
- **Uma subida ou descida lenta e constante**: deslocamento; a 10-x acaba apanhando, mas o olho humano vê antes.

Um bom gráfico LJ também marca as trocas de lote (linhas verticais tracejadas), porque cada lote novo recomeça o cálculo da média / DP próprios, e mostra em cada ponto o código da regra violada, em vez de só colorir o ponto.

---

## O que acontece quando uma regra dispara {/* #what-happens-when-a-rule-trips */}

Quando uma regra rejeita, a corrida de controle é marcada como fora de controle, e o sistema bloqueia os laudos de pacientes para o par (analito + analisador) até o laboratório reconhecer o problema e agir. As opções:

| Ação | Quando usar |
|---|---|
| **Recalibrar e repetir o controle** | A calibração do analisador se deslocou; recalibre e rode o controle de novo |
| **Novo lote de reagente** | O reagente é suspeito (por exemplo, 2-2s depois de uma troca de lote): troque o lote e repita o controle |
| **Erro do operador: repetir** | Um erro pontual evidente (de pipetagem): repita com atenção |
| **Falha do equipamento: chamar a assistência** | Um problema de hardware; o analisador precisa de um técnico |
| **Exceção (com um motivo clínico documentado)** | Um gerente do laboratório contorna o bloqueio por um motivo documentado; a exceção fica no registro de auditoria e aparece como nota de rodapé nos laudos afetados |

Os laudos de pacientes se desbloqueiam automaticamente quando o próximo controle fica dentro dos limites. Uma exceção pertence a uma pessoa identificada, com autoridade para abri-la, e a linha de auditoria traz o nome dela e o motivo.

---

## Além das seis regras básicas {/* #beyond-the-six-base-rules */}

As seis regras básicas são o conjunto canônico. Há extensões para situações específicas:

| Extensão | Dispara quando | Uso |
|---|---|---|
| `2-3s` | 2 seguidas a mais de 3 DP do mesmo lado | Versão mais rígida da 2-2s para métodos muito controlados |
| `3-1s` | 3 seguidas a mais de 1 DP do mesmo lado | Versão mais estreita da 4-1s para grades de corridas mais curtas |
| `7-T` | 7 seguidas com tendência na mesma direção | Detecta um deslocamento gradual antes da 10-x |
| `6-1s` | 6 seguidas a mais de 1 DP do mesmo lado | Intermediária entre a 4-1s e a 10-x |

A maioria dos LIMS modernos oferece essas extensões como combinações configuráveis por analito. O padrão de fábrica costuma ser o conjunto canônico de Westgard; as regras extras são opcionais.

---

## Métrica sigma: o complemento moderno {/* #sigma-metrics--the-modern-complement */}

A métrica sigma quantifica o desempenho analítico de um método em um "valor sigma": em linhas gerais, quantos DP de tolerância cabem entre o viés do método e o erro permitido. A fórmula:

```
sigma = (TEa - |bias|) / CV
```

Aqui, TEa é o erro total permitido (muitas vezes tirado dos limites da CLIA), `|bias|` é o viés sistemático absoluto do método em relação a uma referência, e CV é o coeficiente de variação (DP / média × 100).

Um método com **sigma ≥ 6** é "de classe mundial": quase qualquer conjunto de regras vai apanhar os erros antes que cheguem aos pacientes. Um método com **sigma ≤ 3** é instável e precisa do conjunto mais rígido possível só para se manter seguro. A equipe de Westgard publicou gráficos ("Westgard Sigma Rules") que indicam qual combinação de regras usar conforme o valor sigma do método:

| Sigma | Conjunto recomendado |
|---|---|
| ≥ 6 | Só 1-3s (muito simples) |
| 5 | 1-3s + 2-2s + R-4s |
| 4 | 1-3s + 2-2s + R-4s + 4-1s |
| ≤ 3 | O conjunto canônico completo 1-2s/1-3s/2-2s/R-4s/4-1s/10-x |

A métrica sigma não entra na avaliação das regras; é uma evidência para as análises de desempenho e um dado para escolher o conjunto de regras. Um laboratório acompanha a métrica sigma por analito e a revisa a cada trimestre.

---

## Perguntas frequentes {/* #frequently-asked-questions */}

### Por que a 1-2s não é uma regra de rejeição? {/* #why-isnt-1-2s-a-rejection-rule */}

Porque cerca de 5% das corridas sob controle disparam a 1-2s por puro acaso (a área além de ±2 DP em uma distribuição normal). Tratar toda 1-2s como rejeição produz uma taxa de falsa rejeição de 5%, alta demais para um fluxo clínico de rotina. O artigo de Westgard de 1981 alertava especificamente contra isso. Use a 1-2s como o gatilho que leva à avaliação das regras mais rígidas.

### De quantas medições próprias preciso para trocar a média / DP do fabricante pelos meus? {/* #how-many-in-house-measurements-do-i-need-before-i-can-switch-from-manufacturers-mean--sd-to-in-house */}

Vinte é a resposta canônica: vinte medições próprias no mesmo (nível + lote + analisador) estabilizam a média e o DP o bastante para usá-los. Alguns laboratórios usam 25 a 30 para analitos muito variáveis; baixar o limite para 15 às vezes se faz, mas produz estatísticas mais ruidosas. A maioria dos LIMS modernos traz 20 como padrão e deixa o laboratório mudar por analito.

### Como isso funciona em um laboratório com vários equipamentos? {/* #how-does-this-work-in-a-multi-instrument-lab */}

O controle de qualidade é acompanhado por (analito + analisador + nível + lote). Um laboratório com dois analisadores Cobas fazendo o mesmo exame roda o controle em cada um de forma independente; a avaliação das regras respeita a fronteira do equipamento, então uma tendência 10-x no Cobas-A não bloqueia os laudos do Cobas-B. Esse é o padrão canônico; um LIMS que mistura o controle de vários equipamentos tem um defeito.

### Qual é a diferença entre as regras de Westgard e as da CLSI? {/* #whats-the-difference-between-westgard-and-clsi-rules */}

Elas respondem a perguntas diferentes. As regras de Westgard dizem quando uma corrida deve ser rejeitada. As diretrizes da CLSI dizem como planejar o controle de qualidade em torno de regras como essas: a C24 trata do controle estatístico de qualidade em procedimentos de medição quantitativos, e a EP23, do controle de qualidade do laboratório baseado na gestão de riscos. Um laboratório que se prepara para a acreditação (CAP, CLIA, ISO 15189) costuma precisar das duas coisas: um plano de com que frequência roda controles e o que documenta, e as regras que aplica a cada corrida.

### Posso usar as regras de Westgard em exames qualitativos (positivo / negativo)? {/* #can-i-run-westgard-rules-on-qualitative-tests-positive--negative-results */}

Não diretamente: as regras de Westgard são feitas para medições quantitativas que seguem uma distribuição aproximadamente normal. Exames qualitativos usam outro esquema: em geral, um controle positivo e um negativo acompanham cada lote, e o resultado é binário (o controle positivo deu positivo e o negativo deu negativo?).

### Qual é a taxa de falsa rejeição do conjunto canônico? {/* #whats-the-false-rejection-rate-of-the-canonical-multi-rule-set */}

Maior do que a de qualquer regra isolada dele. Sozinha, a 1-3s rejeita por engano cerca de 0,27% das medições sob controle, então o conjunto completo não pode ficar abaixo disso, e cada regra a mais e cada nível de controle extra a aumentam um pouco. Ainda assim, ela fica muito abaixo dos cerca de 5% de quem rejeita só com a 1-2s, e essa é a razão de o conjunto existir. A sua própria taxa depende de quantos níveis você roda e de quais regras liga.

### Preciso aprender as regras, ou o LIMS cuida delas? {/* #do-i-need-to-learn-the-rules-myself-or-does-the-lims-handle-them */}

Um LIMS que faz controle de qualidade avalia as regras e mostra na corrida o código da regra violada; o gerente do laboratório precisa entender o que cada rejeição significa para escolher a ação corretiva certa. O conhecimento clínico de que "1-3s em geral quer dizer erro aleatório → veja o operador ou a manutenção mais recente" é o que o gerente traz. (O LabFlow avalia as seis regras básicas em cada corrida de controle e retém os resultados de pacientes de uma corrida que quebra uma delas: veja [controle de qualidade](/docs/user-guide/quality-control).)

### As regras de Westgard são usadas fora da bioquímica clínica? {/* #are-westgard-rules-used-outside-clinical-chemistry */}

Sim: as mesmas regras valem para qualquer controle de qualidade quantitativo, incluindo hematologia, imunoensaios, diagnóstico molecular, análises ambientais e segurança dos alimentos. A decisão "sob controle / fora de controle" não depende do método, e as regras também não. Os valores de referência (média, DP) são próprios de cada método; a lógica das regras é universal.

---

## Onde ler mais {/* #where-to-read-more */}

- [O controle de qualidade no LabFlow](/docs/user-guide/quality-control) e [o que não existe no LabFlow](/docs/roadmap).
- O artigo original de Westgard: J.O. Westgard, P.L. Barry, M.R. Hunt, T. Groth, "A Multi-Rule Shewhart Chart for Quality Control in Clinical Chemistry", *Clinical Chemistry* 1981.
- CLSI C24 (controle estatístico de qualidade em procedimentos de medição quantitativos) e CLSI EP23 (controle de qualidade do laboratório baseado na gestão de riscos).
- Westgard.com: o site de referência da família, com exemplos resolvidos em detalhe e outras combinações de regras.

---

**Sobre o LabFlow**: escrito pela equipe do LabFlow. Fale com a equipe em `aoneahsan@gmail.com`: veja [Sobre o LabFlow](/docs/author).

As regras são uma parte da operação de um laboratório. [O que é um LIMS](/blog/what-is-a-lims) mostra onde elas se encaixam.
