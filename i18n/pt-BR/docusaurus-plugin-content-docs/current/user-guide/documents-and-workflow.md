---
sidebar_position: 20
slug: /user-guide/documents-and-workflow
title: Documentos, procedimentos e regras de fluxo
description: "A biblioteca de documentos do LabFlow, procedimentos com versões e aprovação, e o editor de regras, em que nada libera um resultado e o controle é uma trava."
keywords:
  - biblioteca de documentos
  - biblioteca de procedimentos
  - documento controlado
  - retenção de documentos
  - automação do fluxo de trabalho
  - validação automática
image: /img/labflow-social-card.png
---

# Documentos, procedimentos e regras de fluxo

## A biblioteca é um registro lido de três formas {/* #the-library-is-one-register-read-three-ways */}

**`/files`**: tudo o que o laboratório guarda e que não é um resultado (documentos controlados, requisições digitalizadas e laudos emitidos), em uma árvore que se percorre pelo teclado. **Laudos emitidos** lista, por mês, cada laudo que alguém com direito de liberação fechou; um membro da equipe vê os laudos que ele mesmo poderia abrir.

O mesmo registro de documentos controlados também é lido por `/compliance/documents`, que pergunta se um documento está dentro do prazo de revisão, e por `/knowledgebase`, que pergunta o que ele diz. **As mesmas linhas, perguntas diferentes**, e por isso as três páginas nunca vão discordar sobre quais documentos existem.

Um documento em vigor cujo texto este produto ainda não guarda **não mostra tamanho**, em vez de ser omitido. Conteúdo ausente e documento ausente são fatos diferentes.

**A retenção é uma propriedade do documento, não da conta do paciente.** Um paciente pode pedir que a sua conta seja excluída; o laboratório continua com a obrigação legal de guardar o laudo emitido e o registro de quem o leu. Um produto que trata a exclusão como "remover tudo" quebra a segunda obrigação em silêncio.

**Abrir um documento é uma divulgação** e fica registrado com quem o abriu. É por isso que a prévia não carrega sozinha cada arquivo por onde o cursor passa: isso geraria um registro de auditoria que ninguém consegue ler.

## A biblioteca de procedimentos só recebe acréscimos, e um rascunho não está em vigor {/* #the-sop-library-is-append-only-and-a-draft-is-not-in-force */}

**`/knowledgebase`**: procedimentos, com versões e aprovação.

Uma versão é **imutável depois de publicada**. `published_at is null` é a definição inteira de um rascunho, e um documento em edição não muda aquele que as pessoas estão seguindo.

> Um procedimento que mudasse no momento em que alguém digitasse nele faria com que o documento que as pessoas seguem dependesse de quem está com o editor aberto.

Há **um rascunho por documento**, imposto e não presumido: dois rascunhos da mesma próxima versão, feitos por pessoas diferentes, é como um procedimento publicado acaba sem um critério que alguém escreveu e ninguém juntou.

## Nada na paleta do fluxo libera um resultado {/* #nothing-in-the-workflow-palette-releases-a-result */}

**`/workflow`**: regras que o laboratório aplica ao próprio trabalho: um gatilho, condições e ações, colocados com um clique e reordenados com as setas do teclado.

A paleta oferece seis tipos de etapa (gatilho, condição, notificar, sinalizar para revisão, esperar, escalonar), e **não existe um sétimo**. A validação automática só pode sugerir; quem aprova é uma pessoa com essa capacidade.

> Um editor de automações que oferecesse "liberar resultado" especificaria exatamente o que um laboratório regulado não pode fazer, e seria o item de aparência mais natural da lista.

Isso não é imposto deixando um botão fora da tela. O próprio tipo de etapa do banco de dados tem esses seis valores e recusa qualquer outro, então uma etapa de liberação **não pode ser armazenada** por ninguém.

**Sinalizar para revisão** é o equivalente honesto: coloca na fila uma decisão humana.

## O bloqueio do controle de qualidade é uma trava, não uma regra {/* #the-qc-block-is-a-gate-not-a-rule */}

Ele aparece na lista de regras em vigor, porque um responsável pela qualidade precisa vê-lo, e **não tem etapas**, porque não é executado aqui. Ele atua diretamente no caminho dos resultados.

> Um aviso pode passar despercebido; uma trava, não.

Tratá-lo como uma regra comum colocaria um controle de segurança do paciente atrás de um botão de pausa em uma tela de edição.
