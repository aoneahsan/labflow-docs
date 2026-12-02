---
sidebar_position: 14
slug: /user-guide/settings
title: Configurações
description: As configurações do LabFlow reúnem área de trabalho, conta, segurança e organização, incluindo emissão de prontuário, campos personalizados, regras de validação e autenticação de dois fatores.
keywords:
  - configurações do LabFlow
  - configurações do laboratório
  - autenticação de dois fatores
  - prontuário do paciente
  - campos personalizados
image: /img/labflow-social-card.png
---

# Configurações

**`/settings`** abre a seção geral. As demais seções ficam em `/settings/<section>`, e Segurança tem subseções em `/settings/security/<subsection>`.

As configurações usam **um modelo e um formulário**, adaptados a cada seção. O menu lateral, o menu no celular e as rotas vêm do mesmo registro; assim, um link não aparece em um lugar e falta em outro.

## Seções

| Grupo | Seções |
|---|---|
| **Área de trabalho** | Geral · Laboratório · Campos personalizados · Regras de validação |
| **Sua conta** | Notificações · Exibição · Teclado · Entrada biométrica |
| **Segurança** | Segurança, com subseções: Dois fatores · Senha · Sessões · Chaves de segurança · Alertas |
| **Organização** | Administração · Plano e cobrança · Integrações · Atualizações |

## Configurações importantes

**Geral** contém o nome exibido da área de trabalho, o fuso horário, as unidades de medida, o primeiro dia da semana e a página aberta após entrar.

**Laboratório** contém o nome legal registrado, o número da licença, o prefixo do número da amostra e a configuração do dígito verificador, além da aceitação de amostras de outras unidades.

**Administração** define quem pode convidar colegas, o papel padrão de novos usuários, o encerramento da sessão por inatividade e a permissão para exportar dados de pacientes em lote.

**A autenticação de dois fatores funciona.** Ao ativar um aplicativo autenticador, você adiciona um fator TOTP à conta, verificado antes da ativação. Em seguida, o LabFlow mostra dez códigos de recuperação de uso único, uma única vez. Na entrada, você pode optar por lembrar um navegador por sete dias; isso nunca substitui um código novo para assinar um laudo ou abrir uma página administrativa. [O guia de dois fatores](../developers/two-factor.md) explica os códigos e a recuperação.

**A troca obrigatória e periódica de senha foi desativada de propósito.** Ela pode levar alguém a escolher uma senha mais fraca, acrescentar um número ou anotá-la. Uma senha longa e um segundo fator ajudam mais que um prazo fixo.

:::note[O que a área de segurança esclarece]
A entrada habitual no LabFlow usa apenas o Google. Uma senha incorreta é recusada pelo Google antes de chegar ao produto; portanto, não há uma tentativa de senha malsucedida para o LabFlow informar. **Ainda não é possível cadastrar chaves de segurança**, e **não existe uma lista por dispositivo**. Uma sessão não é um dispositivo, e a página não sugere que seja.
:::

## Plano e cobrança e Integrações

**Plano e cobrança** mostra o plano da área de trabalho, seus limites e quando eles mudam. Quando pagamentos com cartão estão ativos, o proprietário do laboratório compra aqui, na web, o plano Laboratório único ou Várias unidades: os dados do cartão são inseridos na página do provedor de pagamento, e o LabFlow nunca guarda o número. Um plano pago se renova até ser cancelado; cancelar interrompe a renovação e mantém o plano até o fim do período. Quando os pagamentos estão desativados, a mudança de plano é combinada com a equipe do LabFlow e aplicada por um administrador. O aplicativo móvel mostra o plano e não tem formulário de cartão. **Ultrapassar um limite não apaga nada**: os registros acima do teto ficam somente para leitura, e a página identifica quais são. A aplicação dos limites fica desativada por padrão ([Administração da plataforma](./platform-administration.md#plans-and-limits)).

**Integrações** lista os sistemas parceiros com os quais a área de trabalho troca arquivos e os analisadores cujos resultados são lançados. *Não existe uma transmissão em tempo real*, e a página não afirma que estão “conectados” ([Interoperabilidade](./interoperability.md)).
