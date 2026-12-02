---
sidebar_position: 90
slug: /roadmap
sidebar_label: Status e limites
title: Status e limites — o que não foi construído
description: Situação do LabFlow: as áreas planejadas foram construídas, o aplicativo web está no ar, o Android está na Google Play e os pagamentos com cartão estão ativos. Esta página mostra o que falta e as garantias que o LabFlow não reivindica.
keywords:
  - status do LabFlow
  - roteiro do LabFlow
  - limites do sistema de laboratório
  - funções não construídas
image: /img/labflow-social-card.png
---

# Status e limites — o que não foi construído

**Todas as áreas planejadas do LabFlow foram construídas, e o aplicativo web está no ar em [labflow.aoneahsan.com](https://labflow.aoneahsan.com).** O [guia do usuário](./user-guide/overview.md) descreve cada uma. Esta página mostra o que ainda está sendo concluído, o que não foi construído e as garantias que o LabFlow não oferece.

## Construído, mas ainda em conclusão

| Área | Situação |
|---|---|
| **Aplicativo Android** | Na [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). A próxima versão, 2.8.0, está pronta para publicação. Veja [O aplicativo Android](./getting-started/android-app.md) |
| **Pagamentos com cartão** | Ativos. O proprietário do laboratório paga pelo plano Laboratório único ou Várias unidades no site, em Configurações → Plano e cobrança; veja [Configurações](./user-guide/settings.md) |
| **API, MCP e webhooks** | Disponíveis com chaves de acesso, documento OpenAPI e consultas limitadas por permissão. O [guia do desenvolvedor](./developers/index.md) explica o alcance de cada conexão |

## Recursos que costumam ser presumidos

Alguns aparecem aqui porque uma versão anterior do site afirmou que existiam. Nenhuma das afirmações abaixo é verdadeira hoje.

| Afirmação | Status |
|---|---|
| Interface HL7, ASTM ou FHIR em tempo real com analisadores, prontuários eletrônicos ou sistemas hospitalares | **Não foi construída.** HL7 v2 e FHIR R4 podem ser [importados e exportados como arquivos](./user-guide/interoperability.md); nada é enviado nem recebido automaticamente |
| Mapeamentos validados com fornecedores de prontuário como Epic e Cerner | **Não foram construídos nem validados** por nenhum fornecedor |
| Aplicativo iOS | **Não foi construído nem está planejado** |
| Extensão de navegador ou complemento de prontuário eletrônico | **Não foram construídos** |
| Pagar uma fatura dentro do portal do paciente | **Não é oferecido.** O paciente pode informar ao laboratório que pretende pagar; o pagamento da fatura é combinado fora do LabFlow. O proprietário pode comprar um plano em Configurações → Plano e cobrança na web |
| Notificação de doenças de declaração obrigatória a uma autoridade de saúde pública | **Não foi construída.** As páginas populacionais contam casos, mas não enviam nada |
| Verificador de sintomas ou aconselhamento diagnóstico | **Excluídos por decisão de projeto.** Veja [Telemedicina](./user-guide/research-population-telemedicine.md#telemedicine) |
| Imagens de lâmina inteira | **Não foram construídas.** O visualizador contém uma imagem enviada por amostra |
| Aprendizado de máquina ou análise preditiva | **Não foram construídos nem planejados.** Quando o LabFlow avalia regras, faz cálculos aritméticos sobre dados registrados e informa isso |
| Extratos de pacientes | **Não são reivindicados aqui** |
| Documentação de validação para 21 CFR Part 11 | **Não foi construída.** Trilhas de auditoria e versões existem, mas o pacote documental não |
| Conformidade HIPAA, autorização FDA, acreditação CAP ou CLIA, SOC 2 | **Não são reivindicadas.** O LabFlow considera a proteção de dados de saúde; veja [Sobre conformidade, com franqueza](./intro.md#on-compliance-said-honestly) |
| Instalação local, VPC dedicada, BAA ou suporte telefônico 24 horas | **Não são oferecidos** |

## Dois status de resultado que existem, mas não são gravados

O vocabulário `result_status` contém oito valores. O aplicativo pode produzir seis. **`preliminary` e `validated` existem, mas nenhuma tela os grava**: permanecem no vocabulário e no filtro porque o fluxo de trabalho correspondente é real. A página deixa isso claro em vez de removê-los silenciosamente.

Veja [Revisão e liberação de resultados](./user-guide/result-review-and-release.md) para conhecer os status em uso.
