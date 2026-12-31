---
sidebar_position: 89
slug: /changelog
sidebar_label: Histórico de mudanças
title: "Histórico de mudanças: o que mudou no LabFlow, e quando"
description: "Cada versão web do LabFlow desde que a nova versão entrou no ar, da mais recente à mais antiga, com o que cada uma trouxe para equipes, pacientes e profissionais."
keywords:
  - histórico de mudanças do LabFlow
  - notas de versão do LabFlow
image: /img/labflow-social-card.png
---

# Histórico de mudanças

**O LabFlow reconstruído é o aplicativo no ar em [labflow.aoneahsan.com](https://labflow.aoneahsan.com) desde 24 de agosto de 2026.** Cada item abaixo é uma versão do aplicativo web, da mais recente à mais antiga. O aplicativo Android segue as mesmas versões; a situação dele está em [O aplicativo Android](./getting-started/android-app.md).

## 1º de janeiro de 2027: o ID do LabFlow e o compartilhamento por seção {/* #1-january-2027--the-labflow-id-and-sharing-by-section */}

- O paciente tem um ID do LabFlow para mostrar na recepção. Um laboratório usa esse ID para pedir resultados anteriores, e o paciente responde seção por seção. Veja [Seu ID do LabFlow](./user-guide/patient-portal.md#your-labflow-id).
- Um laboratório faz o pedido no registro do paciente e lê os laudos liberados que o paciente escolheu. Veja [Pacientes](./user-guide/patients.md#from-other-laboratories).

## 31 de dezembro de 2026: acesso para a família e resultados de um arquivo {/* #31-december-2026--family-access-and-results-from-a-file */}

- Um paciente pode deixar um parente ou um cuidador ler os seus resultados, e interromper isso quando quiser. Veja [Alguém de confiança](./user-guide/patient-portal.md#somebody-you-trust).
- Um laboratório pode deixar a mãe, o pai ou o responsável de um menor ler os laudos liberados dele. Veja [Pacientes](./user-guide/patients.md#a-parent-or-guardian).
- Resultados podem vir de um arquivo CSV ou de texto exportado por um analisador. Veja [Registro de resultados](./user-guide/result-entry.md#results-from-an-analysers-file).

## 31 de dezembro de 2026: o laudo no papel e um exame ao longo do tempo {/* #31-december-2026--the-report-on-paper-and-a-test-over-time */}

- Pacientes podem baixar um laudo em PDF, e a equipe pode imprimir o mesmo arquivo. Veja [O portal do paciente](./user-guide/patient-portal.md#reports-and-their-versions).
- Todo PDF traz um código. Quem está com o papel pode conferir em [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/) qual laboratório o emitiu e se existe uma versão mais nova, sem ver nome nem resultado.
- Escolher o nome de um exame em um laudo mostra como ele mudou com o tempo. Veja [Um exame ao longo do tempo](./user-guide/patient-portal.md#one-test-over-time).
- Ao lado de **Enviar SMS**, o cadastro do paciente agora tem **Enviar pelo WhatsApp**. Veja [Pacientes](./user-guide/patients.md).

## 29 de dezembro de 2026: a sessão continua aberta {/* #29-december-2026--staying-signed-in */}

- Ninguém mais sai da conta por tempo, a não ser que o laboratório peça. O proprietário e os gerentes escolhem em Configurações → Administração: após 15 minutos, 30 minutos ou 2 horas sem atividade, todos os dias, ou a cada certo número de dias. Nos laboratórios que ainda estavam nos 30 minutos iniciais, isso agora está desligado. Veja [Configurações](./user-guide/settings.md).
- Um navegador lembrado dispensa o código de dois fatores por 30 dias em vez de sete, e o aplicativo móvel pede um só código por login. Sair encerra a sessão apenas naquele aparelho. Veja [Dois fatores](./developers/two-factor.md).

## 2 de dezembro de 2026: revisão de resultados e afirmações públicas {/* #2-december-2026--result-review-and-public-claims */}

- Quem registrou um resultado não pode liberá-lo; uma retificação feita por uma pessoa volta à revisão antes da liberação.
- Uma retificação liberada coloca na fila um aviso para os profissionais de saúde vinculados. A demonstração pública agora mostra as seis regras de controle de qualidade, os sete tipos de evento de custódia, um laudo fechado compartilhado e o limite de dez pessoas do plano Grátis.

## 20 de novembro de 2026: conexões e login em dois fatores {/* #20-november-2026--connections-and-two-factor-sign-in */}

- Chaves de acesso, uma API com escopos e um documento OpenAPI, uma conexão MCP e webhooks ficam disponíveis para outros sistemas. Veja o [guia para desenvolvedores](./developers/index.md).
- O login em dois fatores ganha dez códigos de recuperação de uso único e a opção de lembrar o navegador por sete dias. As páginas de administração e as assinaturas de laudos continuam exigindo um código novo. Veja [Dois fatores](./developers/two-factor.md).

## 14 de outubro de 2026: ajuda por IA para a equipe {/* #14-october-2026--staff-ai-help */}

- A equipe pode perguntar como usar o LabFlow e redigir procedimentos a partir de anotações digitadas ou da fala gravada com o Speak. Isso não processa registros de pacientes. Veja [Ajuda por IA para a equipe](./user-guide/ai-help.md).

## 10 de outubro de 2026: pagamentos com cartão {/* #10-october-2026--card-payments */}

- Proprietários de laboratório podem comprar os planos Laboratório único ou Várias unidades em Configurações → Plano e cobrança, na web. O pagamento é feito na página do provedor de pagamentos. Veja [Configurações](./user-guide/settings.md).

## 27 de setembro de 2026: e-mail, velocidade e administração {/* #27-september-2026--email-speed-and-administration */}

- Todos os e-mails passaram a um só modelo com a marca e uma parte em texto simples, enviados por uma só fila de saída. Veja [Avisos por e-mail](./user-guide/email-notifications.md).
- As páginas públicas carregam a partir de HTML já gerado, e a primeira tela pede menos código.
- Administração da plataforma: planos e limites, recompensas por indicação, acesso de suporte e as chaves da plataforma. Veja [Administração da plataforma](./user-guide/platform-administration.md).

## 26 de setembro de 2026: relatórios, pesquisa e interoperabilidade {/* #26-september-2026--reporting-research-and-interoperability */}

- Definições de relatórios salvas, painéis operacionais e achados baseados em regras que dizem qual é a regra. Veja [Análises](./user-guide/analytics.md).
- Estudos de pesquisa, consentimento e exportações sem identificação; contagens populacionais que omitem grupos pequenos. Veja [Pesquisa, saúde populacional e telemedicina](./user-guide/research-population-telemedicine.md).
- HL7 v2 e FHIR R4 exportados e importados como arquivos, e o visualizador de lâminas. Veja [Interoperabilidade](./user-guide/interoperability.md).

## 25 de setembro de 2026: os portais do paciente e do profissional de saúde {/* #25-september-2026--the-patient-and-clinician-portals */}

- O portal do paciente: resultados em palavras simples, laudos fechados, faturas, dar e retirar acesso. Veja [O portal do paciente](./user-guide/patient-portal.md).
- O portal do profissional de saúde, as candidaturas de laboratórios e a área Meu laboratório. Veja [O portal do profissional de saúde](./user-guide/clinician-portal.md) e [Listar um laboratório e a área Meu laboratório](./user-guide/listing-and-my-lab.md).

## 24 de agosto de 2026: a nova versão entra no ar {/* #24-august-2026--the-rebuild-goes-live */}

- O aplicativo reconstruído substituiu o anterior no mesmo endereço, com as mesmas URLs públicas.

O que ainda falta está em [situação e limites](./roadmap.md). As mudanças na API e nos webhooks têm [o seu próprio histórico](./developers/changelog.md). Os artigos novos também chegam ao [feed do site](/feed), e os antigos estão no [blog](/blog).
