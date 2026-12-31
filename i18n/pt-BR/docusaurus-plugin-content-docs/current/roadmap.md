---
sidebar_position: 90
slug: /roadmap
sidebar_label: Situação e limites
title: "Situação e limites: o que não existe"
description: "Onde o LabFlow está: todas as áreas planejadas prontas, o aplicativo web no ar, o Android no Google Play. O que ainda não existe e o que o LabFlow não afirma."
keywords:
  - situação do LabFlow
  - planos do LabFlow
  - limitações do LIMS
  - não existe
image: /img/labflow-social-card.png
---

# Situação e limites: o que não existe

**Todas as áreas planejadas para o LabFlow estão prontas, e o aplicativo web está no ar em [labflow.aoneahsan.com](https://labflow.aoneahsan.com).** O [guia do usuário](./user-guide/overview.md) documenta cada uma. Esta página lista o que ainda está sendo concluído, o que não existe e o que o LabFlow não afirma.

## As partes mais novas e a situação de cada uma {/* #built-not-yet-finished */}

| Área | Onde está |
|---|---|
| **O aplicativo Android** | No [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). Cada versão nova sai lá depois de estar no site. Veja [O aplicativo Android](./getting-started/android-app.md) |
| **Pagamentos com cartão** | Ligados. O proprietário de um laboratório paga o Laboratório único ou o Várias unidades com cartão no site, em Configurações → Plano e cobrança; veja [configurações](./user-guide/settings.md) |
| **API, MCP e webhooks** | Disponíveis, com chaves de acesso, um documento OpenAPI e leituras limitadas por escopo. Veja no [guia para desenvolvedores](./developers/index.md) o que cada conexão alcança |

## Coisas que muitas vezes se supõe que existam {/* #things-frequently-assumed-to-exist */}

Algumas aparecem aqui porque uma versão antiga deste site as afirmava. Nenhuma é verdade hoje.

| Afirmação | Situação |
|---|---|
| IA que lê registros de pacientes | **Não existe.** A [ajuda por IA](./user-guide/ai-help.md) trabalha com procedimentos e com perguntas sobre o LabFlow, e nunca recebe um paciente, um pedido, uma amostra ou um resultado |
| Uma interface HL7, ASTM ou FHIR ao vivo com analisadores, um prontuário eletrônico ou um sistema hospitalar | **Não existe.** HL7 v2 e FHIR R4 são [exportados e importados como arquivos](./user-guide/interoperability.md); nada é enviado ou recebido automaticamente; resultados também podem vir [de um arquivo que um analisador exporta](./user-guide/result-entry.md#results-from-an-analysers-file) |
| Mapeamentos validados com fornecedores de prontuário eletrônico (Epic, Cerner e outros) | **Não existem, e nunca foram validados** com nenhum fornecedor |
| Um aplicativo para iOS | **Não existe, e não está planejado** |
| Uma extensão de navegador ou um complemento de prontuário eletrônico | **Não existe** |
| Pagar uma fatura dentro do portal do paciente | **Não é oferecido.** Um paciente pode avisar o laboratório de que pretende pagar; o pagamento da fatura é combinado fora do LabFlow. Proprietários de laboratório podem comprar um plano em Configurações → Plano e cobrança, na web |
| Notificação de doenças a uma autoridade de saúde pública | **Não existe.** As páginas de população contam; não enviam nada |
| Um verificador de sintomas ou qualquer orientação de diagnóstico | **Recusado de propósito.** Veja [telemedicina](./user-guide/research-population-telemedicine.md#telemedicine) |
| Digitalização de lâmina inteira | **Não existe.** O visualizador de lâminas guarda uma imagem enviada por amostra |
| Aprendizado de máquina ou análise preditiva | **Não existe, e não é a intenção.** Onde o LabFlow avalia regras, elas são aritmética sobre dados registrados, e o produto diz isso |
| Extratos para pacientes | **Não são afirmados aqui** |
| Documentação de validação da Part 11 | **Não existe.** As trilhas de auditoria e as versões existem; o pacote de documentação, não |
| Conformidade com a HIPAA, autorização da FDA, acreditação CAP ou CLIA, SOC 2 | **Não são afirmadas.** O LabFlow é atento à HIPAA: veja [Sobre conformidade](./intro.md#on-compliance-said-honestly) |
| Instalação local, uma VPC dedicada, um BAA, suporte por telefone 24 horas por dia | **Não são oferecidos** |

## Duas situações de resultado que existem, mas nunca são gravadas {/* #two-result-statuses-that-exist-but-are-never-written */}

O vocabulário `result_status` tem oito valores. Seis podem ser alcançados pelo aplicativo. **`preliminary` e `validated` estão presentes e não são gravados por nenhuma tela**: estão no vocabulário e no filtro porque o fluxo de trabalho a que pertencem é real. Uma situação que nenhuma tela consegue produzir é documentada aqui, em vez de retirada em silêncio.

Veja em [revisão e liberação de resultados](./user-guide/result-review-and-release.md) as situações em uso.

O que foi concluído está com data no [histórico de mudanças](./changelog.md). Se você está comparando o LabFlow com um sistema que já tem, [os guias de mudança](./compare/index.md) dizem o que ficaria para trás.
