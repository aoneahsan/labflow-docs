---
slug: /user-guide/analytics
title: Relatórios e análises
description: "Os relatórios do LabFlow: relatórios salvos sobre resultados liberados, números principais com definição, projeção de volume, comparação com pares e achados."
keywords:
  - relatórios de laboratório
  - análises de LIMS
  - tempo de entrega
  - indicadores do laboratório
  - comparação com pares
  - achados de Westgard
image: /img/labflow-social-card.png
---

# Relatórios e análises

Todo número destas páginas é calculado a partir de resultados **liberados** e de eventos registrados. Nenhuma delas grava nada, então uma página que não carrega não pode afetar o registro de um paciente. Nenhuma usa aprendizado de máquina: onde uma regra é avaliada, é aritmética sobre dados que o laboratório registrou.

Para o laudo que o paciente lê, o documento fechado e com versões, veja [o portal do paciente](./patient-portal.md#reports-and-their-versions).

## Relatórios salvos {/* #saved-reports */}

**`/reports`**: *"Monte um, ou execute um que alguém já montou."* Um relatório é montado sobre resultados liberados, agrupados e contados, e pode ser salvo. **Um relatório salvo é compartilhado, não pessoal**, então duas pessoas que executam o mesmo relatório têm a mesma definição. O trabalho em andamento não pode ser contado aqui, porque um número que muda conforme o momento em que foi gerado é um número sobre o qual duas pessoas vão discordar.

## Números principais {/* #key-figures */}

**`/analytics`** e **`/analytics/kpi`**: *"Todo número diz o que conta e quando para de contar."* Resultados liberados, tempo de entrega, amostras rejeitadas e resultados críticos escalonados, cada um com uma tabela que diz exatamente o que conta e o que deixa de fora, mais um detalhamento por setor.

O tempo de entrega é sempre qualificado: **do recebimento ao resultado** é o que o laboratório controla; **da coleta ao resultado** é o que um profissional de saúde sente. O produto não imprime um "TAT" sem qualificação. Menos de cinco resultados liberados no mês mostram o estado vazio em vez de uma mediana.

## Projeção de volume e comparação com pares {/* #volume-outlook-and-peer-benchmark */}

**`/analytics/forecast`** e **`/analytics/peer-benchmark`** são duas abas de uma mesma página de gráficos.

- **Projeção de volume**: resultados liberados por mês, em um eixo vertical que começa em zero e é fixo por laboratório. A projeção é o mesmo mês do ano anterior multiplicado pelo crescimento dos três últimos meses: aritmética, identificada como projeção, desenhada só depois de **doze meses medidos**, e que não alimenta mais nada.
- **Comparação com pares**: o tempo de entrega diante de laboratórios semelhantes, em uma escala fixa de 0 a 72 horas. As frases são calculadas a partir dos números; a página nunca aponta uma causa, porque o sistema não consegue deduzir uma. Com menos de cinco pares não há título de comparação.

## Achados das regras {/* #rule-findings */}

**`/analytics/smart-validation`** e as suas abas (*Validação, Anomalias, Equipamentos, Padrões repetidos, Resumo do laudo, Interpretação, Rejeições, Equipe, Exames adicionais*) listam, cada uma, achados com um título e uma linha de base preenchida com dados registrados.

Onde os dados do produto não permitem rodar uma regra, ele diz isso em vez de simular um resultado:

- As regras de equipamentos leem **as datas previstas de manutenção e de calibração**, não contadores de corridas.
- **Equipe** mostra *"Este laboratório não registra a escala da equipe, então estas regras não têm o que ler."*, nunca "nada encontrado", o que afirmaria que as regras rodaram.
- Uma contagem de menos de cinco pessoas não é mostrada.

## Ferramentas de qualidade {/* #quality-tools */}

Tempo de entrega, seis sigma, cobertura de estoque e satisfação são uma tela com quatro abas em `/quality/*`, documentada com o [controle de qualidade](./quality-control.md#the-four-quality-tools).

## Outras áreas de análise {/* #other-analytical-areas */}

Os registros de pesquisa, as contagens populacionais e os agendamentos de telemedicina têm a sua própria página: [Pesquisa, saúde populacional e telemedicina](./research-population-telemedicine.md).

**Relacionado:** [Painel](./dashboard.md) · [As análises da área Meu laboratório](./listing-and-my-lab.md#my-lab)
