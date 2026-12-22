---
sidebar_position: 16
slug: /user-guide/tools
sidebar_label: "Ferramentas"
title: "Cálcio corrigido, ânion gap e digitalizador"
description: "As pequenas ferramentas do LabFlow: cálcio corrigido e ânion gap, por que nenhum é salvo em um registro, e o digitalizador que guarda a requisição no lugar certo."
keywords:
  - calculadora de laboratório
  - cálcio corrigido
  - ânion gap
  - digitalizador de documentos
  - digitalização de requisição
image: /img/labflow-social-card.png
---

# Ferramentas

Uma página, duas abas: **`/tools/calculators`** e **`/tools/document-scanner`**.

## Calculadoras {/* #calculators */}

Duas, ambas já incluídas:

| Calculadora | Fórmula |
|---|---|
| **Cálcio corrigido** (ajustado pela albumina) | `corrected = total + 0.02 × (40 − albumin)` |
| **Ânion gap** (sem potássio) | `gap = Na − (Cl + HCO₃)` |

As duas imprimem a convenção ao lado do número, porque as duas variam de um lugar para outro. A referência de 40 g/L e o fator 0,02 são próprios de cada laboratório, e as duas convenções do ânion gap diferem em cerca de 4 mmol/L, quase todo o intervalo de referência; por isso a convenção é declarada, não suposta.

As unidades aparecem em cada campo pelo mesmo motivo: uma creatinina em µmol/L posta em uma equação em mg/dL dá uma resposta plausível e errada.

### Não há botão de "salvar no registro", e não haverá {/* #there-is-no-save-to-record-button-and-there-will-not-be-one */}

Um valor calculado não tem amostra, nem método, nem controle de qualidade por trás. Guardado no registro de um paciente, ele ficaria ao lado de resultados medidos com a mesma aparência, e uma verificação delta compararia então uma medição real com uma estimativa aritmética.

Se um laboratório informa uma quantidade calculada, ela é **definida como um exame calculado no painel, pedida e produzida pelo mesmo caminho de resultado de tudo o mais.**

## Digitalizador de documentos {/* #document-scanner */}

Para requisições, termos de consentimento e cartas de encaminhamento. JPEG, PNG ou PDF, até 5 MB, com pelo menos 1000 × 640, e com a requisição inteira no quadro, incluindo a assinatura do profissional.

Os dois limites recusam por um motivo que a página informa:

- **Grande demais**: uma fotografia na resolução máxima do celular. Um arquivo de um digitalizador de mesa ou um PDF é menor e muito mais fácil de ler.
- **Pequeno demais**: *uma requisição fotografada do outro lado da mesa perde a letra manuscrita muito antes de alguém notar, então é recusada aqui em vez de guardada ilegível.*

Um documento é anexado a **um paciente** (pelo número do prontuário) ou a **um pedido** (pelo número impresso na etiqueta da amostra, não pelo número do pedido, porque um pedido pode ter várias amostras e o documento pertence a uma delas). Uma referência que este laboratório não tem é recusada: *um documento guardado no paciente errado é encontrado por uma auditoria, não por quem o guardou.*

**A página em si não armazena nada.** O documento é anexado pelo registro a que pertence, que é onde ficam a regra de retenção e a entrada de auditoria. Um digitalizador que guardasse documentos por conta própria criaria registros que ninguém conseguiria explicar depois.
