---
sidebar_position: 1
slug: /user-guide/overview
title: Visão geral do guia do usuário
description: "Cada área do LabFlow, página por página: do paciente ao resultado liberado, a gestão do laboratório, os portais, as análises, a troca de dados e a administração."
keywords:
  - guia do usuário do LabFlow
  - fluxo de trabalho de um LIMS
  - telas do LabFlow
  - software para o fluxo do laboratório
image: /img/labflow-social-card.png
---

# Visão geral do guia do usuário

Uma página para cada área pronta do LabFlow. Cada uma cita os endereços que cobre, então nada aqui descreve uma tela que não existe. O que não foi feito está em [Situação e limites](../roadmap.md).

## A espinha clínica {/* #the-clinical-spine */}

Uma amostra pode ser pedida, coletada, registrada, etiquetada, levada à bancada, ter o resultado registrado, revisado, liberado e retificado. Estas páginas seguem esse caminho.

| Página | O que cobre |
|---|---|
| [Pacientes](./patients.md) | `/patients`, o registro, a edição, a emissão de prontuários, a mesclagem de duplicados |
| [Catálogo de exames](./test-catalogue.md) | `/tests` e como adicionar, ver e editar um exame |
| [Painéis e intervalos de referência](./panels-and-reference-ranges.md) | `/tests/panels`, `/reference-ranges`, `/results/personalized-ranges` |
| [Pedidos](./orders.md) | `/orders` e `/tests/orders`, prioridade, situação do pedido, importação de um pedido HL7 |
| [Amostras e cadeia de custódia](./specimens.md) | `/samples`, o registro da amostra, `/samples/register`, `/samples/collections` |
| [Registro de amostras e bancada](./accessioning.md) | `/samples/scan` e o recebimento de uma entrega |
| [Etiquetas e códigos de barras](./labels.md) | `/labels` e `/tools/barcode-generator` |
| [Registro de resultados](./result-entry.md) | `/results/entry`, `/results`, o registro do resultado |
| [Revisão e liberação de resultados](./result-review-and-release.md) | `/results/review`, `/results/validation-rules`, escalonamentos, retificações |
| [Painel](./dashboard.md) | `/dashboard` |

## A gestão do laboratório {/* #running-the-laboratory */}

| Página | O que cobre |
|---|---|
| [Usuários e acesso](./users-and-access.md) | `/users`, funções, alcance de liberação, retirar e restaurar o acesso |
| [O seu perfil e a verificação de identidade](./profile-and-identity.md) | `/profile`, `/profile/verification` |
| [Configurações](./settings.md) | `/settings` e as suas seções |
| [Formulários](./forms.md) | `/forms`, `/forms/builder`, respostas |
| [Ferramentas](./tools.md) | `/tools/calculators`, `/tools/document-scanner` |
| [Cobrança, pagamentos e guias](./billing.md) | `/billing`, `/billing/payments`, `/billing/claims`, `/billing/reports` |
| [Estoque e equipamentos](./inventory-and-equipment.md) | `/inventory`, `/equipment` |
| [Controle de qualidade](./quality-control.md) | `/quality-control`, `/quality-control/materials`, as quatro ferramentas `/quality/*` |
| [Conformidade, trilha de auditoria e assinaturas](./compliance-and-audit.md) | `/compliance/*`, `/audit-trail`, `/signatures` |
| [Documentos, procedimentos e fluxo de trabalho](./documents-and-workflow.md) | `/files`, `/knowledgebase`, `/workflow` |
| [Ajuda por IA para a equipe](./ai-help.md) | o menu Ajuda, `/knowledgebase` |
| [Agendamentos e agenda](./appointments-and-calendar.md) | `/appointments`, `/calendar` |
| [Coleta domiciliar](./home-collection.md) | `/home-collection`, com as rotas e o registro pelo celular |
| [Registros em campo](./field-captures.md) | `/samples/field-captures` |
| [Publicar um laboratório e Meu laboratório](./listing-and-my-lab.md) | `/apply-lab-owner`, `/my-lab/*`, solicitações entre profissionais de saúde e laboratórios |

## Análise e troca de dados {/* #analysis-and-exchange */}

| Página | O que cobre |
|---|---|
| [Relatórios e análises](./analytics.md) | `/reports`, `/analytics/*` |
| [Pesquisa, saúde populacional e telemedicina](./research-population-telemedicine.md) | `/research/*`, `/population/*`, `/telemedicine/*` |
| [Interoperabilidade](./interoperability.md) | Arquivos HL7 v2 e FHIR R4, `/emr/connections`, `/integration/*` |
| [Notificações por e-mail](./email-notifications.md) | O que é enviado por e-mail, a quem, e o que um e-mail nunca contém |

## Portais e a plataforma {/* #portals-and-the-platform */}

| Página | O que cobre |
|---|---|
| [Portal do paciente](./patient-portal.md) | `/portal/*`, o link de um só laudo, opinião |
| [Portal do profissional de saúde](./clinician-portal.md) | `/clinician/*` |
| [Programa de indicação](./referral-programme.md) | `/profile/referrals` |
| [Administração da plataforma](./platform-administration.md) | `/admin/*`, `/maintenance` |

## Duas regras que valem em toda parte {/* #two-rules-that-apply-everywhere */}

**Um só autor por valor.** Tudo o que fica guardado como cópia neste sistema é escrito por um único caminho, e nenhuma função do lado do usuário pode escrevê-lo diretamente. A situação de uma amostra é o resumo da sua trilha de custódia; a de um resultado só muda por uma única função de transição. Dois caminhos escrevendo o mesmo campo é como um sistema de laboratório começa a discordar de si mesmo.

**Nada é excluído.** Um vínculo retirado, uma amostra rejeitada, um exame descontinuado, um resultado substituído e um registro de paciente mesclado continuam existindo. Um registro que some é um laboratório que não consegue explicar o que aconteceu.

O assunto é novo para você? Comece por [o que é um LIMS](/blog/what-is-a-lims). Todas as páginas também estão no [mapa do site](/sitemap), onde dá para pesquisá-las.
