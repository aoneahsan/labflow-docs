---
slug: /user-guide/interoperability
title: "Interoperabilidade: HL7 e FHIR em arquivos"
description: "O que a área de interoperabilidade do LabFlow faz: HL7 v2 e FHIR R4 em arquivos para baixar ou importar, um cadastro de sistemas e páginas de analisadores."
keywords:
  - exportação HL7 v2
  - FHIR R4 DiagnosticReport
  - importação HL7 ORM
  - integração com prontuário eletrônico
  - interface de analisador
  - visualizador de lâminas
image: /img/labflow-social-card.png
---

# Interoperabilidade: analisadores, prontuários eletrônicos e arquivos HL7/FHIR

:::warning[Não existe nenhuma interface ao vivo]
O LabFlow **não tem conexão ao vivo** com nenhum analisador, prontuário eletrônico ou sistema hospitalar. Ele não envia nem recebe mensagens. HL7 v2 e FHIR circulam **como arquivos**, que uma pessoa baixa ou importa. Todas as páginas desta área dizem isso onde importa.
:::

## HL7 v2 e FHIR R4 em arquivos {/* #hl7-v2-and-fhir-r4-as-files */}

Os dois sentidos rodam no navegador; nada é enviado a um servidor para conversão.

**Exportar.** Um laudo liberado é baixado como uma **mensagem HL7 v2 `ORU^R01`** ou um **pacote FHIR R4 `DiagnosticReport`**, no grupo **Baixar** do laudo, no [portal do paciente](./patient-portal.md#reports-and-their-versions). O que acontece com o arquivo depois é com a pessoa que o baixou.

**Importar.** Em **`/orders`**, **Importar um pedido HL7** lê uma mensagem de pedido HL7 v2 (`ORM^O01`), colada ou escolhida como um arquivo `.hl7` ou `.txt` de até 64 KB. Isso cria um pedido em **rascunho**: nada é criado até você confirmar. No painel do pedido, uma pessoa escolhe então **Fazer este pedido** ou **Descartar o rascunho**. Um arquivo que não é uma mensagem `ORM^O01` é recusado, e nada dele é lido.

Não foi feita nenhuma validação com a implementação de nenhum fornecedor de prontuário eletrônico.

## Conexões com prontuários eletrônicos: um cadastro {/* #emr-connections--a-register */}

**`/emr/connections`** e **`/emr/connections/:connectionId`**: *"Isto é um cadastro."* Cada linha registra um sistema parceiro: nome, protocolo, endereço, o contato do outro lado e a situação. **O endereço serve só de registro; o LabFlow não envia nada para ele.** A página de detalhe informa que ainda não se trocam mensagens pelo LabFlow.

Os sistemas são adicionados e editados na janela **Cadastrar um sistema**. Um laboratório não pode cadastrar dois sistemas com o mesmo nome.

## Ligações com analisadores e o painel em tempo real {/* #instrument-links-and-the-live-board */}

**`/integration/instruments`**: *"Todos os analisadores, e como os resultados deles chegam ao LabFlow."* Montada com o que está registrado: corridas por analisador, resultados com a hora de registro e o que ainda não foi liberado. A página diz que não existe interface com analisadores e que **as horas mostradas são as do registro do resultado, não as de quando o analisador o produziu.**

**`/integration/equipment-hub`**: o **Painel em tempo real**, para uma tela na parede do laboratório: a última corrida de cada analisador, quantos resultados não foram liberados e se o controle de qualidade retém os resultados dele. Ele **não mostra nenhum número de uso, produtividade ou eficiência**, porque nada os mede.

## Visualizador de lâminas {/* #slide-viewer */}

**`/integration/pathology-viewer`**: uma imagem enviada por amostra (JPG ou PNG, até 15 MB), com achados marcados nela. Abra-o digitando o número de uma amostra (`?specimen=<accession>`) ou pelo link **Visualizador de lâminas** no registro de uma amostra. Cada marca registra a posição, a ampliação, quem a fez e quando. Uma marca é retirada com um motivo, nunca excluída. Não há digitalização de lâmina inteira nem divisão da imagem em blocos.

## Configurações → Integrações {/* #settings--integrations */}

`/settings/integrations` lista os sistemas parceiros cadastrados e os analisadores de que se registram resultados. Nada ali diz "Conectado".

Se você está escolhendo entre os dois formatos de arquivo, [HL7 v2 e FHIR R4 lado a lado](/blog/hl7-v2-vs-fhir-r4) explica quando cada um é pedido.

**Relacionado:** [Pedidos](./orders.md) · [Estoque e equipamentos](./inventory-and-equipment.md)
