---
title: Verificar uma licença
description: Como verificar uma licença white label do LabFlow pela chave ou pelo domínio em que a instalação responde, o que significa cada resposta e o que ela nunca mostra.
keywords:
  - verificar licença do LabFlow
  - verificação de licença white label
  - verificação de chave de licença
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Verificar uma licença

A [página de verificação](https://labflow.aoneahsan.com/verify-license/) confere uma licença de duas formas. A resposta vem do nosso serviço de licenças.

**Pela chave.** Digite a chave que veio no e-mail da licença. As chaves começam com `LABFLOW-WL-`.

**Pelo domínio.** Digite o endereço em que uma instalação responde, como `app.yourlab.com`. O serviço lê o arquivo da licença em `https://<domain>/.well-known/labflow-white-label-license.json` e confere a chave citada nele.

## Quem costuma precisar disto {/* #who-usually-needs-this */}

**Um paciente a quem se pede para entrar em um endereço que não conhece.** O site de um laboratório licenciado tem nome e cores próprios, então não vai se parecer com o LabFlow. Verificar o domínio mostra se a licença cita aquele laboratório. Não diz nada sobre a qualidade dos exames dele; para isso, peça o certificado de acreditação e confira o número com a entidade que o emitiu.

**Um laboratório a quem um revendedor oferece o LabFlow.** Peça a chave antes de assinar. Compare as plataformas e o fim do período de atualizações com o que lhe disseram.

**Quem tem uma licença e acrescenta um segundo endereço.** Uma nova unidade em um novo domínio só fica coberta depois de ser incluída na licença. Verifique aqui antes de imprimi-lo em uma [etiqueta de amostra ou em um laudo](../user-guide/labels.md).

## As respostas {/* #the-answers */}

| Resposta | Significado |
|---|---|
| Válida | A licença está ativa. |
| Emitida, em preparação | Paga, e a instalação ainda não está no ar. |
| Revogada | A licença não está mais ativa. |
| Domínio não coberto | O domínio serve um arquivo de licença, mas essa licença não o cobre. |
| Sem arquivo de licença | O domínio não serve nenhum arquivo de licença do LabFlow. |
| Sem resposta | O domínio não respondeu por HTTPS em cinco segundos. |

## O que uma resposta mostra, e o que nunca mostra {/* #what-an-answer-shows-and-never-shows */}

Ela mostra para quem é a licença, os domínios, as plataformas e as datas. Nunca mostra um endereço de e-mail, um telefone ou o preço pago, e a verificação nunca lê nada de dentro de uma instalação.

Já o que os pacientes e a equipe de um laboratório podem ver dentro de uma instalação é decidido pelo [isolamento entre laboratórios e pela segurança por linha](../architecture/tenancy-and-rls.md), e nenhuma verificação de licença passa por ali.

## Uma instalação cuja licença não está ativa {/* #a-deployment-whose-licence-is-not-active */}

Uma instalação licenciada verifica a própria licença uma vez ao abrir e de novo quando é reaberta. Se a licença foi revogada, ou se o domínio não está coberto, ela mostra que a licença não está ativa e traz um link para cá. Nada nela é excluído. Se não for possível alcançar o nosso serviço de licenças, a instalação continua funcionando e verifica de novo na próxima abertura.
