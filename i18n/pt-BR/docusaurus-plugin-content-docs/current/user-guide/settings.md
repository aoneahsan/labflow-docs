---
sidebar_position: 14
slug: /user-guide/settings
sidebar_label: "Configurações"
title: "Configurações: espaço, segurança e prontuários"
description: "As configurações do LabFlow para o espaço de trabalho, você, a segurança e a organização: prontuários, e-mails, saída automática, regras e dois fatores."
keywords:
  - configurações do LabFlow
  - configurações do laboratório
  - autenticação de dois fatores
  - emissão de prontuários
  - saída automática
image: /img/labflow-social-card.png
---

# Configurações

**`/settings`** é a seção geral; todas as outras são `/settings/<section>`, e a segurança tem as suas próprias subseções em `/settings/security/<subsection>`.

As configurações são **um só modelo e um só formulário**, ajustados para cada seção, em vez de uma página feita à mão por assunto. O menu lateral, o menu do celular e a tabela de rotas saem do mesmo registro, então um link nunca pode existir em um e faltar nos outros.

## As seções {/* #the-sections */}

| Grupo | Seções |
|---|---|
| **Espaço de trabalho** | Geral · Laboratório · Regras de validação |
| **Você** | Notificações · Exibição · Teclado · Aplicativos e assistentes |
| **Segurança** | Segurança, com as subseções: Dois fatores · Acesso · Sessões · Chaves de segurança · Alertas |
| **Organização** | Administração · Plano e cobrança · Integrações · Atualizações |

## Configurações que vale a pena conhecer {/* #settings-worth-knowing-about */}

**Geral** traz o nome de exibição do espaço de trabalho, o fuso horário, as unidades de medida, o primeiro dia da semana e a página em que o login chega.

**Laboratório** guarda a razão social e o número da licença, para que qualquer pessoa da equipe possa citá-los com exatidão. Os laudos não imprimem nenhum dos dois. A página também mostra como se forma um número de amostra: uma letra, o ano, uma sequência e um dígito verificador.

**Notificações** decide quais eventos chegam a você por e-mail. Cada pessoa define os seus, e cada evento fica desligado até você ligá-lo. Um e-mail sobre um resultado crítico é sempre enviado.

**Administração** decide quem pode convidar um colega, a função padrão de um usuário convidado e se as sessões são encerradas automaticamente. Isso fica desligado até o laboratório ligar: após 15 minutos, 30 minutos ou 2 horas sem atividade, todos os dias, ou a cada certo número de dias, de 1 a 365. Vale no navegador para todos os que trabalham no laboratório; no aplicativo móvel, a sessão continua aberta até a pessoa sair. Um aviso aparece um minuto antes. Um aparelho sem conexão, ou com trabalho ainda por enviar, continua conectado.

Só o proprietário e os gerentes do laboratório podem alterar Laboratório e Administração.

**A autenticação de dois fatores é de verdade.** Cadastrar um aplicativo autenticador cria um fator TOTP na sua conta, verificado antes de ficar ativo. Depois o LabFlow mostra, uma única vez, dez códigos de recuperação de uso único. A tela de login pode lembrar um navegador por 30 dias, se você escolher isso; um navegador lembrado nunca vale para assinar um laudo nem para abrir uma página de administração. [O guia de dois fatores](../developers/two-factor.md) explica os passos do código e da recuperação.

**A troca forçada de senha está desligada, de propósito.** A troca faz as pessoas escolherem uma senha mais fraca com um número no fim e anotá-la; o comprimento e um segundo fator fazem mais do que um calendário.

:::note[Onde a página de segurança é honesta sobre si mesma]
O login do LabFlow é só pelo Google, então uma senha digitada errada é recusada pelo Google antes que este produto veja qualquer coisa: não há aqui nenhuma tentativa de login falha para informar. **As chaves de segurança são adicionadas à sua conta do Google**, onde você entra, não ao LabFlow. Uma **lista por aparelho não está disponível**. Uma sessão não é um aparelho, e a página diz isso em vez de sugerir o contrário.
:::

## Plano e cobrança, e Integrações {/* #plan--billing-and-integrations */}

**Plano e cobrança** mostra o plano deste espaço de trabalho, os limites dele e quando isso muda. Enquanto os pagamentos com cartão estão ligados, o proprietário do laboratório paga aqui, na web, o Laboratório único ou o Várias unidades com cartão: o cartão é digitado na página do provedor de pagamento, e o LabFlow nunca guarda um número de cartão. Um plano pago se renova até ser cancelado; o cancelamento interrompe a renovação e mantém o plano até o fim do período. Enquanto estão desligados, uma mudança de plano é combinada com a equipe do LabFlow e aplicada por um administrador. O aplicativo para celular mostra o plano e não tem formulário de cartão. **Passar de um limite nunca exclui nada**: os registros acima do teto ficam somente para leitura, e a página diz quais. A aplicação dos limites vem desligada por padrão ([Administração da plataforma](./platform-administration.md#plans-and-limits)).

**Integrações** lista os sistemas parceiros com que este espaço de trabalho troca arquivos e os analisadores de que se registram resultados. *Não há envio ao vivo*, e nada ali diz "Conectado" ([Interoperabilidade](./interoperability.md)).

O que se muda aqui afeta o que as pessoas veem em outros lugares: a [listagem pública](./listing-and-my-lab.md), os [avisos por e-mail](./email-notifications.md) que saem e os setores que uma pessoa pode receber em [usuários e acesso](./users-and-access.md).
