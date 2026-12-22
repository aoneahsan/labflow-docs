---
slug: /user-guide/research-population-telemedicine
title: Pesquisa, saúde populacional e telemedicina
description: "Três áreas pequenas do LabFlow e os seus limites: pesquisa só com consentimento, contagens que nunca viram uma lista, e telemedicina que não pratica medicina."
keywords:
  - consentimento para biobanco
  - exportação sem identificação
  - contagens de saúde populacional
  - telemedicina do laboratório
  - amostras para pesquisa
image: /img/labflow-social-card.png
---

# Pesquisa, saúde populacional e telemedicina

Estas três áreas são pequenas de propósito, e cada uma é um módulo que um administrador da plataforma pode desligar para todos (veja [Administração da plataforma](./platform-administration.md#platform-settings-and-maintenance)). Cada uma tem uma página com abas.

## Pesquisa {/* #research */}

**`/research/biospecimens`**, **`/research/consents`**, **`/research/analytics`**, **`/research/deidentify`**, **`/research/genomics`**: *"Amostras guardadas para pesquisa, e o consentimento que permite guardá-las."*

- **Os estudos** são adicionados na aba de consentimentos, com um código de estudo e um título.
- **Guardar uma amostra para pesquisa exige um consentimento em vigor** para aquele estudo; sem ele, a gravação é recusada.
- Um consentimento registra a versão do folheto informativo com que o paciente concordou. Uma retirada é registrada como histórico, nunca como exclusão.
- **As contagens de coorte** usam uma faixa etária, nunca uma data de nascimento, e uma contagem abaixo de cinco não é mostrada.
- **A exportação sem identificação** produz um conjunto de dados que um pesquisador pode levar. A chave de reidentificação fica no laboratório.
- **Genômica** registra um encaminhamento a outro destino e, depois, a data em que o laudo chegou.

## Saúde populacional {/* #population-health */}

**`/population/surveillance`**, **`/population/chronic-care`**, **`/population/sdoh`**, **`/population/vaccinations`**: *contagens, não pessoas*. A área responde "quantos", nunca "quem".

- **Vigilância** conta resultados positivos por semana e por exame. **O LabFlow não envia notificações de doenças de notificação compulsória.**
- **Doenças crônicas** conta três coortes fixas identificadas pelo código LOINC (HbA1c, eTFG e LDL nos dois últimos resultados). Um exame só conta quando o laboratório associou o código LOINC dele.
- **A visão por ponto de coleta** agrega só por ponto de coleta, nunca por uma característica de uma pessoa, e omite toda contagem abaixo de cinco.
- **Sorologia** conta resultados *compatíveis com imunidade*, nunca "imunes". Quais resultados contam é uma configuração por exame, no formulário do exame.

## Telemedicina {/* #telemedicine */}

**`/telemedicine/consultations`**, **`/telemedicine/education`**, **`/telemedicine/medications`**, **`/telemedicine/symptom-checker`**: *"Quatro telas a distância, e nenhuma delas pratica medicina."*

- **Consultas**: um agendamento com um profissional de saúde; *um agendamento, não um registro clínico*. Cancelar mantém o agendamento no registro, marcado como cancelado; ninguém é avisado automaticamente.
- **Educação**: artigos que explicam um exame, nunca um resultado.
- **Medicamentos**: informados pelo próprio paciente e identificados assim, com uma observação opcional sobre os exames em que um medicamento pode interferir.
- **Verificador de sintomas**: a página explica por que se recusa a ser um e indica uma consulta no lugar.

Uma amostra guardada para um estudo começa como uma [amostra](./specimens.md) comum, coletada de um [paciente cadastrado](./patients.md).

**Relacionado:** [Relatórios e análises](./analytics.md) · [Conformidade e auditoria](./compliance-and-audit.md)
