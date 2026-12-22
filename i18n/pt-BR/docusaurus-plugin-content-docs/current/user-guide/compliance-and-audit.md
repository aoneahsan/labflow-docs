---
sidebar_position: 19
slug: /user-guide/compliance-and-audit
title: Conformidade, trilha de auditoria e assinaturas
description: "O registro de conformidade e a trilha de auditoria do LabFlow: sem editar nem excluir, abrir um paciente também fica registrado, e a assinatura vale para uma versão."
keywords:
  - trilha de auditoria
  - somente acréscimo
  - HIPAA
  - CAPA
  - assinatura eletrônica
  - 21 CFR Part 11
image: /img/labflow-social-card.png
---

# Conformidade, trilha de auditoria e assinaturas

## A trilha de auditoria não tem editar nem excluir {/* #the-audit-trail-has-no-edit-and-no-delete */}

**`/audit-trail`**: uma única leitura de todas as trilhas de acréscimo que o produto mantém.

Não há controle de edição, nem de exclusão, nem ação nas linhas. **Nem um desativado, nem um atrás de uma permissão: nenhum.** A ausência é o recurso, e é a primeira coisa que um avaliador procura.

Isso não é imposto escondendo botões. **Nenhuma função do lado do usuário tem INSERT, UPDATE ou DELETE em nenhuma tabela de eventos**, o que é conferido nos catálogos de privilégios do próprio banco de dados, e não presumido.

**Ler o registro de um paciente é um evento.** A maioria das linhas da trilha são leituras, porque a pergunta de uma investigação é quase sempre quem *olhou*.

**Uma exportação também é auditada**: ela aparece na trilha com o filtro que a produziu, escrita antes de a exportação ser oferecida, e não depois.

## A tabela de cobertura lista o que não está coberto {/* #the-coverage-table-lists-what-is-not-covered */}

**`/compliance/hipaa`** publica o que o produto de fato registra, contado, por laboratório, e uma ação sem fonte não informa nada em vez de informar zero.

> Uma tabela de cobertura que só lista o que está coberto descreve um sistema em que ninguém consegue achar os buracos.

Uma linha é uma admissão aberta: uma busca vazia não é registrada, e a página diz isso.

## As ocorrências seguem etapas de CAPA {/* #incidents-carry-a-capa-state-machine */}

**`/compliance/incidents`**: uma ocorrência passa da investigação para a ação corretiva e preventiva, e cada passagem é um evento, não um campo que alguém sobrescreve.

**`/compliance/documents`**, **`/compliance/training`** e **`/compliance/reports`** dividem a mesma estrutura, a que se chega pela faixa de abas.

## Uma assinatura vale para uma versão, não para um documento {/* #a-signature-binds-a-version-not-a-document */}

**`/signatures`**: declarações nos termos do 21 CFR Part 11.

Uma assinatura **pede uma nova autenticação** e fica ligada à **versão exata do documento** que foi assinada. Se o documento mudar depois, a assinatura antiga não passa adiante: ela é riscada e mantida, e a nova versão precisa ser assinada de novo.

> Um visto verde sobre um conteúdo que ninguém aprovou é pior do que visto nenhum.

A trilha de auditoria daqui é uma leitura das regras descritas em [registros e trilhas](../architecture/records-and-trails.md). Quem tem qual função hoje está em [usuários e acesso](./users-and-access.md).
