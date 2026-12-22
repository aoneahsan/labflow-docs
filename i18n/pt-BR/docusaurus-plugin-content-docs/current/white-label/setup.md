---
title: Configurar uma instalação licenciada
description: "O que acontece entre pagar uma licença white label do LabFlow e a sua instalação responder no seu próprio domínio, etapa por etapa, e o que cada uma pede."
keywords:
  - configuração white label do LabFlow
  - instalação white label
  - LIMS com domínio próprio
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Configurar uma instalação licenciada

1. **Você escolhe as plataformas e paga.** A [página de preços](https://labflow.aoneahsan.com/white-label/pricing/) pede ao nosso serviço de licenças o total da sua escolha e abre a página de pagamento com esse valor. Você paga por transferência bancária para a nossa conta Wise e informa ali a referência da transferência.
2. **Chega o e-mail da licença.** Ele é enviado depois que confirmamos a transferência, com a chave da licença e o certificado. A página a que você volta depois de pagar lê o pedido uma vez e não concede nada por si só.
3. **Você responde com o seu domínio e a sua marca.** O domínio continua registrado no seu nome. Envie os arquivos do logotipo e as cores na mesma resposta.
4. **Nós instalamos.** Conectamos o domínio, preparamos o certificado dele, aplicamos a marca e enviamos o endereço a você quando ele responder.

Não prometemos um prazo para a etapa 4: ela depende do DNS do seu domínio e da chegada dos arquivos da marca.

## A metade do trabalho que cabe ao laboratório {/* #the-laboratorys-half-of-the-work */}

Quando o endereço responde, é um LabFlow vazio. Quatro coisas só o seu laboratório pode colocar nele, na ordem em que dependem umas das outras:

| Primeira semana | Por que vem aqui |
|---|---|
| [Criar o laboratório](../getting-started/create-or-join-a-laboratory.md): nome, cidade, setores, fuso horário | Todos os outros registros pertencem a um laboratório, e os setores que você marca viram os direitos de liberação que você distribui |
| [Preencher o catálogo de exames](../user-guide/test-catalogue.md) e os [intervalos de referência](../user-guide/panels-and-reference-ranges.md) | Os dois chegam vazios de propósito. Os intervalos precisam ser os que você verificou para os seus próprios métodos |
| [Adicionar os materiais de controle](../user-guide/quality-control.md), com a média e o desvio padrão de pelo menos vinte corridas | Enquanto um material não tem esses números, uma corrida de controle não tem com o que ser julgada |
| [Convidar a equipe](../user-guide/users-and-access.md) e dizer quem pode liberar o quê | Um convite vai para um endereço do Google, então reúna esses endereços primeiro |

Depois, cadastre um paciente de teste, peça um exame e leve-o até um [resultado liberado](../user-guide/result-review-and-release.md) com a sua própria marca, antes de chegar uma amostra de verdade.

## O que vale a pena resolver antes de pagar {/* #things-worth-settling-before-you-pay */}

- **Quem tem o acesso ao domínio.** Conectar o seu endereço exige adicionar um registro de DNS, e essa é a etapa que mais costuma ficar esperando por alguém.
- **Se a sua equipe tem contas do Google.** O LabFlow não guarda senhas, nem em uma instalação licenciada nem na nossa.
- **O que acontece com os resultados antigos.** Nada é importado, então o seu sistema antigo precisa continuar legível.

## O que a instalação serve {/* #what-the-deployment-serves */}

Toda instalação licenciada serve o arquivo da licença em `/.well-known/labflow-white-label-license.json` e, ao lado dele, o certificado em PDF. Nós adicionamos os dois na instalação; você não precisa fazer isso. Qualquer pessoa pode conferi-los na [página de verificação](https://labflow.aoneahsan.com/verify-license/).
