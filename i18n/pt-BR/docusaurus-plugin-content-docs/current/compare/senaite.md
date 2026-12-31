---
slug: /compare/senaite
title: "Mudar do SENAITE LIMS para o LabFlow"
description: "Mudar do SENAITE LIMS para o LabFlow: o que vem junto, o que não vem, e os preços e recursos do SENAITE LIMS segundo as próprias páginas em 20 de dezembro de 2026."
keywords:
  - alternativa ao SENAITE LIMS
  - mudar do SENAITE LIMS
  - LabFlow comparado com o SENAITE LIMS
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Mudar do SENAITE LIMS para o LabFlow

Um LIMS de código aberto sob GPLv2 que você mesmo instala com Docker ou pelo PyPI, ou usa por meio de um prestador de serviço, sem taxa de licença. **Última verificação: 20 de dezembro de 2026.** <a href="https://www.senaite.com" target="_blank" rel="noopener noreferrer nofollow">Confira o SENAITE LIMS você mesmo</a>: se uma página diz algo mais novo do que esta, ela é que está certa.

A comparação lado a lado, com os limites do próprio LabFlow, está [no site do LabFlow](https://labflow.aoneahsan.com/compare/senaite/). Esta página é sobre como fazer a mudança.

## Antes de mudar {/* #before-you-move */}

- Escolha o SENAITE se você tem quem cuide de um servidor Linux, quer o código-fonte nas suas mãos e nenhuma taxa de licença, e se o seu é um laboratório de ensaios, mais do que um que atende pacientes.
- Escolha o LabFlow se você não quer hospedar nada, quer que os pacientes leiam os resultados e os profissionais peçam exames no mesmo registro, e quer o plano gratuito já hospedado para você.

O que você deixaria de ter, segundo as próprias páginas do SENAITE LIMS:

- Código aberto.

## A mudança, passo a passo {/* #the-move-step-by-step */}

1. **Primeiro, tire os seus dados do SENAITE LIMS.** O SENAITE LIMS é de código aberto e é você quem o roda, então uma cópia do seu banco de dados já está à sua disposição. Guarde-a: o LabFlow não lê nada dela diretamente.
2. **[Crie uma conta](../getting-started/quick-start.md).** O login é com o Google, e não há senha para definir.
3. **[Configure o laboratório](../getting-started/create-or-join-a-laboratory.md).** São cinco etapas, com o nome, os setores e o fuso horário.
4. **[Monte o catálogo de exames](../user-guide/test-catalogue.md)** e depois os [painéis e intervalos de referência](../user-guide/panels-and-reference-ranges.md). Tudo isso é digitado. Não há importação em massa.
5. **[Convide a sua equipe](../user-guide/users-and-access.md)** e dê uma função a cada pessoa.
6. **[Cadastre os pacientes](../user-guide/patients.md)** conforme eles chegam. Não há importação em massa de pacientes nem de resultados antigos, então o seu sistema antigo continua sendo o arquivo do que veio antes.
7. **[Receba pedidos](../user-guide/orders.md).** Um sistema que envia mensagens de pedido HL7 v2 pode entregá-las uma por vez, como arquivos, e cada uma vira um pedido em rascunho, como explica a página de [interoperabilidade](../user-guide/interoperability.md). Não há fluxo em tempo real.
8. **[Registre](../user-guide/result-entry.md) e [libere](../user-guide/result-review-and-release.md) um resultado** de uma amostra de verdade antes de passar a bancada para o novo sistema, e use os dois lado a lado até confiar nele.

## Você está entregando o servidor {/* #you-are-handing-over-the-server */}

Com o SENAITE, o banco de dados é seu, então tirar os dados está nas suas mãos: faça um backup completo e mantenha uma cópia da instalação antiga rodando em uma máquina de reserva, para consultar resultados antigos. O LabFlow não lê nada dela. Depois da mudança, não há servidor para você atualizar, e também nenhum que você possa abrir. Não há login no banco de dados, e as exportações são os [arquivos que as telas oferecem](../user-guide/interoperability.md) mais uma [API só de leitura](../developers/index.md).

As palavras do SENAITE também são outras. Os clientes dele são organizações que enviam amostras; no LabFlow, o centro é um paciente, e o médico solicitante recebe uma [conta de profissional de saúde](../user-guide/clinician-portal.md). Se os seus clientes são empresas que enviam amostras de água ou de alimentos, pare aqui, porque o LabFlow não tem esse tipo de cliente.

## Os preços do SENAITE LIMS {/* #senaite-limss-prices */}

Como as próprias páginas os informavam em 20 de dezembro de 2026, sem conversão entre moedas. Os do LabFlow estão na [página de preços](https://labflow.aoneahsan.com/pricing/).

| Plano | Preço | O que a página diz | Origem |
|---|---|---|---|
| SENAITE LIMS | Free | Sem taxa de licença; código aberto (GPLv2); hospedagem e suporte ficam por sua conta | <a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">Fonte</a> |


## O que cada um diz que faz {/* #what-each-one-says-it-does */}

"Não informado nas páginas que consultamos" não é um não. Pergunte ao SENAITE LIMS. A coluna do LabFlow lista só o que já foi lançado.

| O que procuramos | SENAITE LIMS | LabFlow |
|---|---|---|
| Preço na página pública | Sim (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Sim |
| Plano gratuito ou sem custo para a pessoa | Sim (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Sim |
| Pacientes consultam seus resultados pela internet | Não informado nas páginas que consultamos | Sim. Para resultados de laboratórios que usam o LabFlow. |
| A pessoa decide quem pode ver um registro | Não informado nas páginas que consultamos | Sim. Um laudo fechado por um link, o registro inteiro para um parente ou cuidador, ou as seções escolhidas para um laboratório. A pessoa pode interromper cada acesso. |
| Compartilhar apenas uma parte (um exame, um laudo) | Não informado nas páginas que consultamos | Sim. A pessoa escolhe para outro laboratório as seções de exames, por exemplo só hematologia, e pode mudá-las depois. Ele lê laudos liberados e não muda nada. |
| Um laboratório pede acesso pelo identificador da pessoa, que aceita o pedido | Não informado nas páginas que consultamos | Sim. A pessoa mostra o ID do LabFlow, o laboratório pede acesso com ele e nada se abre antes de a pessoa aceitar. |
| O acesso pode ser revogado depois | Não informado nas páginas que consultamos | Sim |
| Guarda dos registros por anos, declarada na página | Não informado nas páginas que consultamos | Em parte. O Grátis guarda 12 meses e depois deixa só para leitura. Os planos pagos não têm limite. Não se promete um número de anos. |
| Controle de qualidade integrado | Em parte (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Sim |
| Interfaces HL7 ou FHIR | Não informado nas páginas que consultamos | Em parte. Em arquivos, na entrada e na saída. Sem fluxo em tempo real. |
| Várias unidades ou filiais na mesma conta | Não informado nas páginas que consultamos | Sim |
| Aplicativo para Android | Não informado nas páginas que consultamos | Sim |
| Funciona no navegador | Sim (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Sim |
| Aplicativo para computador | Não informado nas páginas que consultamos | Não. Não existe no produto hoje. Apenas navegador e Android. |
| Compromisso de backup declarado na página | Não informado nas páginas que consultamos | Não. Hoje não assumimos compromisso de backup ou recuperação. |
| Análises de dados para o laboratório | Não informado nas páginas que consultamos | Sim |
| A coleta continua sem conexão | Não informado nas páginas que consultamos | Sim |
| Laudos enviados por SMS ou WhatsApp pelo sistema | Não informado nas páginas que consultamos | Não. Um link para SMS abre no celular. Nada é enviado pelo sistema. |
| Hospedado pelo fornecedor na nuvem | Não informado nas páginas que consultamos | Sim. Somente hospedagem. Não oferecemos instalação local. |
| Código aberto | Sim (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fonte</a>) | Não |


## O que o LabFlow não tem {/* #what-labflow-does-not-have */}

O LabFlow não tem aplicativo para computador, não promete um prazo de guarda e não assume compromisso de backup. Nenhum laboratório o usa em produção. A lista completa está em [Situação e limites](../roadmap.md).
