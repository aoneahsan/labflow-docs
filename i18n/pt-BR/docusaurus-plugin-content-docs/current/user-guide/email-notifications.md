---
slug: /user-guide/email-notifications
title: Avisos por e-mail
description: Sobre quais eventos o LabFlow envia e-mail, quem recebe cada um, e por que nenhum e-mail traz um resultado, um exame ou o nome de um paciente.
keywords:
  - avisos por e-mail do LIMS
  - e-mail de resultado pronto
  - aviso de resultado crítico
  - privacidade dos avisos ao paciente
image: /img/labflow-social-card.png
---

# Avisos por e-mail

O LabFlow envia **só e-mails transacionais**: uma mensagem porque aconteceu algo que diz respeito a você. Não há sequências de marketing.

:::note[Um e-mail é um aviso; o aplicativo é o registro]
Todos os e-mails usam um só modelo com a marca e uma parte em texto simples. Tudo o que um e-mail menciona também está no aplicativo, então trate o e-mail como um aviso e o aplicativo como o registro.
:::

## Nenhum conteúdo clínico em um e-mail {/* #no-clinical-content-in-an-email */}

**Um e-mail nunca traz um resultado, um valor, o nome de um exame ou o nome de um paciente.** Ele diz que há algo esperando e pede que você entre:

- O aviso de laudo pronto de um paciente diz para **entrar para lê-lo**.
- O aviso de resultado crítico verificado, para a equipe, segue a mesma regra: sem paciente, sem exame, sem valor.
- O aviso de exame pedido para o seu paciente não diz o nome do paciente.

Dois e-mails que uma versão antiga do produto enviava deixaram de existir pelo mesmo motivo: **nenhum código de dois fatores vai por e-mail** (o segundo fator é um aplicativo autenticador), e **o LabFlow nunca envia o link de um laudo** a um endereço que alguém digitou; em vez disso, um paciente compartilha um laudo com o [link de um só laudo](./patient-portal.md#sharing-and-stopping-it).

## O que é enviado por e-mail {/* #what-is-emailed */}

| Grupo | E-mails |
|---|---|
| **Conta e acesso** | Convite para a equipe · Convite para o portal do paciente · Convite para profissional de saúde · Alerta de segurança de um novo aparelho · Alerta de segurança quando os dois fatores mudam |
| **Decisões de análise** | Verificação de identidade aprovada, com pedido de mais informações ou rejeitada · Candidatura de laboratório aprovada ou rejeitada |
| **Contato e pedidos sobre dados** | Uma mensagem de contato ou um pedido sobre dados chegando à caixa do LabFlow · Confirmação a quem fez um pedido sobre dados · A resposta: recebido, realizado ou retirado |
| **Pacientes** | Um laudo está pronto · Uma fatura espera por você · Um laboratório pede a sua opinião · Uma visita é confirmada, muda de horário ou é cancelada |
| **Avisos à equipe** | Um resultado crítico é verificado · Uma corrida de controle é rejeitada · Uma amostra é rejeitada no recebimento · Uma fatura passa de 30 dias · Um laudo que você assinou é retificado |
| **Profissionais de saúde** | Um exame é pedido para o seu paciente. Desligado até você ligá-lo em **Os seus dados → E-mails** |
| **Avisos da plataforma** | Os termos ou a política de privacidade mudam · Os limites do plano passam a ser aplicados |

**Não há e-mail de boas-vindas**: toda conta começa com um convite ou uma candidatura aprovada, e os dois já são enviados por e-mail.

## Pedidos de opinião {/* #feedback-requests */}

Um e-mail que pede opinião vai para o endereço da conta do paciente no portal. O link abre `/feedback/:token`, que não faz login de ninguém e não mostra nenhum resultado. Veja [Opinião depois de uma visita](./patient-portal.md#feedback-after-a-visit).

**Relacionado:** [Portal do paciente](./patient-portal.md) · [Configurações](./settings.md)
