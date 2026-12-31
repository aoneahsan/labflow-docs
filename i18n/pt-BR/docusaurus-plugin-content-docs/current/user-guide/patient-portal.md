---
slug: /user-guide/patient-portal
title: O portal do paciente
description: "O que um paciente vê no LabFlow: resultados em palavras simples, histórico, laudos e versões, faturas, dar e retirar acesso, e links de um só laudo."
keywords:
  - portal do paciente
  - portal de resultados de exames
  - compartilhar resultados de exames
  - fatura do paciente
  - baixar HL7 v2
  - baixar FHIR R4
image: /img/labflow-social-card.png
---

# O portal do paciente

O portal é uma área separada para pacientes, em **`/portal`**. Ele mostra os resultados que um laboratório liberou para você, de todos os laboratórios que você já usou, e nada que um laboratório não tenha liberado. Não é um vínculo com um laboratório: uma conta de paciente não vê uma lista de trabalho, uma amostra nem o registro de outra pessoa.

Quem liga a sua conta ao seu registro de paciente é o laboratório. Até que um laboratório libere alguma coisa, o portal diz isso com clareza: *"Nenhum laboratório compartilhou um resultado com você."*

## As páginas {/* #the-pages */}

| Endereço | O que mostra |
|---|---|
| `/portal` | Os resultados que chegaram há pouco, cada um com uma leitura de uma linha e o que acontece a seguir |
| `/portal/history` | *"Tudo, com o mais antigo no fim."* Todos os resultados e todas as mensagens, de todos os laboratórios, em uma lista de que nada é removido. Filtros: Tudo, Resultados, Mensagens |
| `/portal/notifications` | Mensagens sobre os seus resultados e as suas visitas |
| `/portal/reports/:reportId` | Um laudo, com as versões e as observações |
| `/portal/results/:resultId` | Um exame ao longo do tempo, de todos os laboratórios que o mediram |
| `/portal/invoices/:invoiceId` | Uma fatura e como ela é quitada |
| `/portal/orders/:orderId` · `/portal/home-collections/:collectionId` | Um pedido, ou uma visita domiciliar agendada |
| `/portal/shares` | Quem pode ler os seus resultados, e o link de um só laudo |
| `/portal/people` · `/portal/people/:accessId` | As pessoas que deixam você ler os resultados delas, e o registro de uma delas |
| `/portal/id` · `/portal/requests/:requestId` · `/portal/shares/:shareId` | O seu ID do LabFlow, um laboratório que pede acesso e o que um laboratório pode ler |
| `/portal/profile` | *"O que guardamos sobre você, e quem colocou ali."* |

## Resultados em palavras simples {/* #results-in-plain-words */}

O cartão de um resultado diz se cada número está dentro ou fora do intervalo habitual, e nada mais. **Não é um diagnóstico.** O portal informa que *um resultado fora do intervalo habitual não é automaticamente um problema* e, de propósito, não diz o que um número significa para você: o médico que pediu o exame tem o seu histórico e pode dizer.

O que acontece a seguir é montado com o que o registro de fato contém. Quando o pedido cita um profissional com vínculo aceito pelo laboratório, a página diz que o seu médico tem o resultado. Quando não cita, ela diz quem pediu o exame e que *o laboratório não envia resultados a mais ninguém em seu nome*.

## Laudos e as suas versões {/* #reports-and-their-versions */}

Um laudo é um retrato fixo de resultados liberados, montado pelo laboratório. Ele nunca é editado:

- Um laudo corrigido é uma **nova versão**. A anterior é mantida exatamente como era, e a página diz qual versão você está lendo e se existe uma mais nova.
- **Perguntas e observações** abaixo de um laudo só recebem acréscimos. Nada escrito ali é editado ou excluído.
- **PDF para ler ou imprimir** é o laudo como documento de verdade: o laboratório, o seu nome, cada valor com unidade, faixa e sinalização, e a versão. A equipe do laboratório imprime o mesmo arquivo, então os dois não podem ser diferentes.
- **Baixar** entrega o laudo como uma **mensagem HL7 v2** ou um **pacote FHIR R4**: *"Arquivos para outro sistema ler. Não há fluxo em tempo real, então nada é enviado a lugar nenhum, a menos que você mesmo envie o arquivo."* Veja [HL7 v2 e FHIR em arquivos](./interoperability.md#hl7-v2-and-fhir-r4-as-files).

## Um exame ao longo do tempo {/* #one-test-over-time */}

Em um laudo, escolha o nome de um exame. **`/portal/results/:resultId`** desenha em uma linha todos os resultados liberados desse exame, com a faixa habitual atrás, diz quanto o mais recente mudou desde a vez anterior e lista todos em uma tabela.

Resultados em outra unidade, ou escritos em palavras, aparecem só na tabela. **A linha nunca junta duas unidades.** Como o resto do portal, a página diz o que mudou, e não o que isso significa.

## O código de um laudo impresso {/* #the-code-on-a-printed-report */}

O PDF traz um código QR e um código curto de doze caracteres. Quem está com o papel pode escanear, ou digitar o código em [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/), sem entrar em conta nenhuma. A página responde com o laboratório, o número, a versão e a data do laudo, e se uma versão mais nova o substituiu.

Ela **nunca mostra de quem é o laudo, o que foi examinado ou o que foi encontrado**. Um código digitado errado é diferenciado de um que nunca foi emitido, para você saber quando ler de novo.

## Faturas, sem tela de pagamento {/* #invoices-without-a-checkout */}

A página de uma fatura mostra o que ela cobre e de quem é. **Nada pode ser comprado no portal.** A página de pagamento (`/portal/invoices/:invoiceId/pay`) permite avisar o laboratório de que você pretende pagar; ela mesma diz que não aceita cartão, que não é uma tela de pagamento e que apertar o botão não movimenta dinheiro. A fatura continua em aberto até o laboratório registrar o pagamento.

## Compartilhar, e parar de compartilhar {/* #sharing-and-stopping-it */}

**`/portal/shares`** lista todos os que podem ler os seus resultados. Retirar o acesso de alguém vale na hora, não exige motivo, e a pessoa não é avisada. A página é honesta sobre o limite: retirar o acesso não desfaz o que a pessoa já leu.

**Um laboratório nunca vê essa lista**, então um laboratório não tem como saber que você também usa outro.

**Devolver o acesso.** Um profissional cujo acesso você retirou continua na página, com o dia em que você o retirou e o botão **Devolver o acesso**. Isso vale na hora, e a confirmação oferece **Desfazer**. Se o profissional não trabalha mais com o laboratório que fez os seus exames, a página diz isso em vez de oferecer o botão. Um link de um só laudo não pode ser devolvido; crie um novo.

**Link de um só laudo.** Para mostrar um laudo a alguém que não está na lista, crie um link para ele. Ele abre em `/portal/shared/:token`, não pede login, mostra aquele laudo com todos os seus exames e mais nada, e **deixa de funcionar sozinho depois de sete dias**. Você pode encerrá-lo antes. Um link não é um login: qualquer pessoa que o tenha pode abrir aquele laudo, então envie-o como enviaria qualquer coisa particular.

## Alguém de confiança {/* #somebody-you-trust */}

Em `/portal/shares`, **Adicionar alguém** permite que um parente ou um cuidador leia o seu registro pela própria conta. Você escolhe **Seus resultados** ou **Seus resultados e agendamentos**. A pessoa recebe por e-mail um link que funciona por 14 dias e entra com a conta Google desse endereço. O e-mail não traz nenhuma informação de saúde.

Ela lê os seus laudos liberados, o PDF e cada exame ao longo do tempo, e **não pode mudar nada**. Você vê quando ela abriu o seu registro pela última vez. A interrupção vale na hora e o motivo não é informado; **Devolver o acesso** desfaz. Cinco pessoas podem ler um registro ao mesmo tempo.

Quem lê por alguém encontra essa pessoa em **Pessoas de quem você cuida** (`/portal/people`). Cada página diz de quem é o registro aberto.

## Seu ID do LabFlow {/* #your-labflow-id */}

**Seu ID do LabFlow** (`/portal/id`) tem doze letras e números, e também aparece como um quadrado para escanear. Mostre na recepção de um laboratório que você ainda não usou. Sozinho, ele não abre nada: o laboratório só pode pedir. Você recebe então um e-mail sem nenhuma informação de saúde, e o pedido fica esperando na sua visão geral. Se alguém tem o seu ID e não deveria, **Gerar um novo ID** o substitui na hora.

O pedido mostra qual laboratório está pedindo e por quê. Escolha as seções que ele pode ler, por exemplo só hematologia, e use **Compartilhar estas**, ou use **Recusar**. O laboratório não é avisado da recusa, e um pedido sem resposta termina em sete dias. Se você aceitar, as pessoas que trabalham com resultados lá veem o seu nome, a sua data de nascimento e os laudos que outros laboratórios liberaram para você nessas seções. **Elas não podem mudar nada.**

Em **Quem pode ver isto** (`/portal/shares`) você abre esse laboratório para mudar as seções ou interromper, e isso vale na hora. **Quem abriu o quê** lista as aberturas: a data, os exames e a função da pessoa, não o nome.

## Os seus dados {/* #your-details */}

`/portal/profile` separa o que você mesmo pode mudar (o nome usado no contato, um telefone, o idioma das mensagens, se quer ser avisado quando um resultado está pronto) do que só um laboratório pode corrigir, porque faz parte de um registro clínico. As ofertas de laboratórios perto de você ficam **desligadas, a menos que você as ligue**.

## Opinião depois de uma visita {/* #feedback-after-a-visit */}

Um laboratório pode pedir a sua opinião por um link para `/feedback/:token`. Essa página não faz login de ninguém e não mostra nenhum resultado. Os comentários são lidos pela equipe de qualidade do laboratório e não são pontuados por software. *"Ninguém responde a esta caixa, e nada daqui chega a um profissional de saúde."*

**Relacionado:** [Avisos por e-mail](./email-notifications.md) · [Portal do profissional de saúde](./clinician-portal.md)
