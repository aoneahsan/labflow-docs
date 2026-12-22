---
slug: /user-guide/clinician-portal
title: O portal do profissional de saúde
description: "O portal do profissional de saúde no LabFlow: pedir exames, ler resultados liberados, confirmar os críticos e saber quais laboratórios aceitam os seus pedidos."
keywords:
  - portal do profissional de saúde
  - pedido de exames
  - confirmação de resultado crítico
  - pedido eletrônico de exames
  - portal do médico solicitante
image: /img/labflow-social-card.png
---

# O portal do profissional de saúde

O portal do profissional de saúde fica em **`/clinician`**. É um lugar para ler, não um laboratório em miniatura. Um profissional pede e lê; nada aqui mexe em uma amostra, em uma corrida ou em uma liberação.

**Uma conta de profissional não é um vínculo com um laboratório.** Um profissional pode ter relação com vários laboratórios, e cada laboratório concede ou retira a sua.

## As páginas {/* #the-pages */}

| Endereço | Para que serve |
|---|---|
| `/clinician` | Resultados críticos à sua espera, pedidos ainda em aberto e resultados liberados para você |
| `/clinician/orders/new` | Fazer um pedido: *"É daqui que um pedido realmente vem."* |
| `/clinician/orders` · `/clinician/orders/:orderId` | Tudo o que você pediu, e até onde cada pedido chegou |
| `/clinician/patients` · `/clinician/patients/:patientId` | As pessoas para quem você fez pedidos; não é um cadastro de pacientes |
| `/clinician/results` · `/clinician/results/:resultId` | Resultados liberados, com o intervalo de referência que valia quando cada um foi produzido |
| `/clinician/critical-results` | Resultados críticos esperando que você confirme o recebimento |
| `/clinician/test-catalog` | O catálogo de um laboratório, só para leitura, com o tempo de entrega e se um exame é encaminhado a outro |
| `/clinician/profile` | Os seus dados, e quais laboratórios aceitam os seus pedidos |

## Conseguir que um laboratório aceite os seus pedidos {/* #getting-a-laboratory-to-accept-your-orders */}

Um pedido precisa de um laboratório que tenha aceitado o seu consultório. Você pede isso com uma solicitação em **`/requests/new`**, um laboratório por solicitação, e a acompanha em **`/my-requests`**. O laboratório responde do lado dele (veja [Listar um laboratório e a área Meu laboratório](./listing-and-my-lab.md#requests)).

Em `/clinician/profile`, *"não solicitado" não é "recusado"*: um laboratório a que você nunca pediu não tomou nenhuma decisão sobre você. O seu número de registro é conferido por um laboratório antes de o seu primeiro pedido ser aceito, e um telefone de retorno é obrigatório, porque é para ele que um laboratório liga quando sai um valor crítico.

## Fazer um pedido {/* #placing-an-order */}

O formulário pergunta para quem é o pedido, qual laboratório, quais exames e por quê. O paciente é identificado por **um identificador opaco, nunca por um nome, uma data de nascimento ou um número de prontuário**, então nenhum dado que o identifique chega a um endereço nem a um evento de análise. Só aparecem os laboratórios que aceitaram o seu consultório. A pergunta clínica é um texto livre que chega a uma pessoa; ela não é interpretada nem usada para sugerir exames.

## Resultados críticos são confirmados, não só mostrados {/* #critical-results-are-acknowledged-not-just-shown */}

Um resultado crítico que só apareceu na tela ainda não foi comunicado. Confirmar o recebimento em `/clinician/critical-results` registra quem o viu e quando, e é esse registro que diz ao laboratório que o resultado chegou a uma pessoa. Ler um resultado é um ato; confirmar que o recebeu é outro. Os resultados confirmados continuam visíveis por sete dias.

Se a página não carrega, ela diz isso e não mostra uma fila vazia: o laboratório também escalona os resultados críticos por telefone.

## O que um profissional pode ver {/* #what-a-clinician-can-see */}

Só registros em que está clinicamente envolvido: pedidos feitos por ele ou pelo seu consultório. Qualquer outra coisa responde *"Este registro não é seu para ler."* Os resultados retificados mostram os dois valores: o que você tinha e o que o substituiu.

**Relacionado:** [Revisão e liberação de resultados](./result-review-and-release.md) · [Portal do paciente](./patient-portal.md)
