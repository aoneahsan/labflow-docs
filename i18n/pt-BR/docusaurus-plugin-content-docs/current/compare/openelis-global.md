---
slug: /compare/openelis-global
title: "Mudar do OpenELIS Global para o LabFlow"
description: "Mudar do OpenELIS Global para o LabFlow: o que vem junto e o que não vem, com os preços e recursos dele segundo as próprias páginas em 20 de dezembro de 2026."
keywords:
  - alternativa ao OpenELIS Global
  - mudar do OpenELIS Global
  - LabFlow comparado com o OpenELIS Global
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Mudar do OpenELIS Global para o LabFlow

Um sistema de laboratório de código aberto, baseado em FHIR, sob a Mozilla Public License, implantado por ministérios e parceiros técnicos, de unidades isoladas a redes nacionais. **Última verificação: 20 de dezembro de 2026.** <a href="https://openelis-global.org" target="_blank" rel="noopener noreferrer nofollow">Confira o OpenELIS Global você mesmo</a>: se uma página diz algo mais novo do que esta, ela é que está certa.

A comparação lado a lado, com os limites do próprio LabFlow, está [no site do LabFlow](https://labflow.aoneahsan.com/compare/openelis-global/). Esta página é sobre como fazer a mudança.

## Antes de mudar {/* #before-you-move */}

- Escolha o OpenELIS Global se você é um ministério, uma rede de saúde pública ou um implantador com equipe técnica, e o objetivo é um sistema baseado em FHIR sem custo de licença em muitas unidades.
- Escolha o LabFlow se você é um laboratório sem equipe de implantação, quer hospedagem, portal do paciente e presença no diretório incluídos, e aceita HL7 e FHIR como arquivos, sem fluxo em tempo real.

O que você deixaria de ter, segundo as próprias páginas do OpenELIS Global:

- Código aberto.

## A mudança, passo a passo {/* #the-move-step-by-step */}

1. **Primeiro, tire os seus dados do OpenELIS Global.** O OpenELIS Global é de código aberto e é você quem o roda, então uma cópia do seu banco de dados já está à sua disposição. Guarde-a: o LabFlow não lê nada dela diretamente.
2. **[Crie uma conta](../getting-started/quick-start.md).** O login é com o Google, e não há senha para definir.
3. **[Configure o laboratório](../getting-started/create-or-join-a-laboratory.md).** São cinco etapas, com o nome, os setores e o fuso horário.
4. **[Monte o catálogo de exames](../user-guide/test-catalogue.md)** e depois os [painéis e intervalos de referência](../user-guide/panels-and-reference-ranges.md). Tudo isso é digitado. Não há importação em massa.
5. **[Convide a sua equipe](../user-guide/users-and-access.md)** e dê uma função a cada pessoa.
6. **[Cadastre os pacientes](../user-guide/patients.md)** conforme eles chegam. Não há importação em massa de pacientes nem de resultados antigos, então o seu sistema antigo continua sendo o arquivo do que veio antes.
7. **[Receba pedidos](../user-guide/orders.md).** Um sistema que envia mensagens de pedido HL7 v2 pode entregá-las uma por vez, como arquivos, e cada uma vira um pedido em rascunho, como explica a página de [interoperabilidade](../user-guide/interoperability.md). Não há fluxo em tempo real.
8. **[Registre](../user-guide/result-entry.md) e [libere](../user-guide/result-review-and-release.md) um resultado** de uma amostra de verdade antes de passar a bancada para o novo sistema, e use os dois lado a lado até confiar nele.

## Pergunte quem mais depende dos seus dados {/* #ask-who-else-depends-on-your-data */}

Uma instalação do OpenELIS Global costuma ser uma entre muitas. Um ministério, um programa ou um laboratório de referência pode estar lendo dela por FHIR, e o LabFlow vai interromper isso, porque só [grava FHIR em um arquivo](../user-guide/interoperability.md) quando alguém pede. Descubra quem recebe esses dados antes de marcar uma data. Se um relatório nacional é montado com a sua instalação, a decisão de mudar não é só sua.

Para um laboratório particular que o usa sozinho é mais fácil. Faça um backup, mantenha a instalação antiga legível e comece no LabFlow com pacientes novos a partir de uma segunda-feira escolhida. O LabFlow não notifica nada a uma autoridade de saúde pública; as [páginas de população](../user-guide/research-population-telemedicine.md) contam e param por aí, então a notificação obrigatória continua sendo feita à mão.

## Os preços do OpenELIS Global {/* #openelis-globals-prices */}

Como as próprias páginas os informavam em 20 de dezembro de 2026, sem conversão entre moedas. Os do LabFlow estão na [página de preços](https://labflow.aoneahsan.com/pricing/).

| Plano | Preço | O que a página diz | Origem |
|---|---|---|---|
| OpenELIS Global | Free | Custo de licença zero; código aberto (MPL); hospedagem e implantação ficam por sua conta | <a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">Fonte</a> |


## O que cada um diz que faz {/* #what-each-one-says-it-does */}

"Não informado nas páginas que consultamos" não é um não. Pergunte ao OpenELIS Global. A coluna do LabFlow lista só o que já foi lançado.

| O que procuramos | OpenELIS Global | LabFlow |
|---|---|---|
| Preço na página pública | Sim (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Sim |
| Plano gratuito ou sem custo para a pessoa | Sim (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Sim |
| Pacientes consultam seus resultados pela internet | Não informado nas páginas que consultamos | Sim. Para resultados de laboratórios que usam o LabFlow. |
| A pessoa decide quem pode ver um registro | Não informado nas páginas que consultamos | Sim. Um laudo fechado por um link, o registro inteiro para um parente ou cuidador, ou as seções escolhidas para um laboratório. A pessoa pode interromper cada acesso. |
| Compartilhar apenas uma parte (um exame, um laudo) | Não informado nas páginas que consultamos | Sim. A pessoa escolhe para outro laboratório as seções de exames, por exemplo só hematologia, e pode mudá-las depois. Ele lê laudos liberados e não muda nada. |
| Um laboratório pede acesso pelo identificador da pessoa, que aceita o pedido | Não informado nas páginas que consultamos | Sim. A pessoa mostra o ID do LabFlow, o laboratório pede acesso com ele e nada se abre antes de a pessoa aceitar. |
| O acesso pode ser revogado depois | Não informado nas páginas que consultamos | Sim |
| Guarda dos registros por anos, declarada na página | Não informado nas páginas que consultamos | Em parte. O Grátis guarda 12 meses e depois deixa só para leitura. Os planos pagos não têm limite. Não se promete um número de anos. |
| Controle de qualidade integrado | Não informado nas páginas que consultamos | Sim |
| Interfaces HL7 ou FHIR | Sim (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Em parte. Em arquivos, na entrada e na saída. Sem fluxo em tempo real. |
| Várias unidades ou filiais na mesma conta | Sim (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Sim |
| Aplicativo para Android | Não informado nas páginas que consultamos | Sim |
| Funciona no navegador | Não informado nas páginas que consultamos | Sim |
| Aplicativo para computador | Não informado nas páginas que consultamos | Não. Não existe no produto hoje. Apenas navegador e Android. |
| Compromisso de backup declarado na página | Não informado nas páginas que consultamos | Não. Hoje não assumimos compromisso de backup ou recuperação. |
| Análises de dados para o laboratório | Não informado nas páginas que consultamos | Sim |
| A coleta continua sem conexão | Não informado nas páginas que consultamos | Sim |
| Laudos enviados por SMS ou WhatsApp pelo sistema | Não informado nas páginas que consultamos | Não. Um link para SMS abre no celular. Nada é enviado pelo sistema. |
| Hospedado pelo fornecedor na nuvem | Não informado nas páginas que consultamos | Sim. Somente hospedagem. Não oferecemos instalação local. |
| Código aberto | Sim (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Não |


## O que o LabFlow não tem {/* #what-labflow-does-not-have */}

O LabFlow não tem aplicativo para computador, não promete um prazo de guarda e não assume compromisso de backup. Nenhum laboratório o usa em produção. A lista completa está em [Situação e limites](../roadmap.md).
