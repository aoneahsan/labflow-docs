---
sidebar_position: 13
slug: /user-guide/profile-and-identity
title: O seu perfil e a verificação de identidade
description: "O seu perfil e a verificação de identidade no LabFlow: o que é seu e não do laboratório, o que cada laboratório verifica, e por que ninguém abre o documento."
keywords:
  - verificação de identidade
  - perfil
  - documento de identidade
  - envio privado
  - verificação pelo laboratório
image: /img/labflow-social-card.png
---

# O seu perfil e a verificação de identidade

## O seu perfil {/* #your-profile */}

**`/profile`** guarda o que é **seu**, não de um laboratório: nome, sobrenome e um telefone direto. O seu nome de exibição é montado a partir dos dois nomes no mesmo salvamento.

O seu endereço de e-mail fica na própria conta e é alterado por ela, não aqui.

Tudo o que pertence a um laboratório (a sua função, o seu alcance de liberação, o seu cargo) é de cada laboratório e fica no vínculo. Veja [usuários e acesso](./users-and-access.md).

## Verificação de identidade {/* #identity-verification */}

**`/profile/verification`**.

**Cada laboratório verifica por conta própria.** Existe um registro de verificação por pessoa **em cada laboratório**, porque um laboratório que se convenceu de quem você é não fez isso em nome de outro. Reenviar recomeça a revisão no mesmo registro, em vez de abrir um novo.

### O que é verificado {/* #what-is-checked */}

Exatamente três coisas, e todas mecânicas:

1. O arquivo é de um **tipo aceito** (JPEG, PNG ou PDF), determinado pelos bytes e não pelo nome do arquivo.
2. Ele está **dentro do limite de tamanho** (5 MB).
3. **O arquivo abriu**, e uma imagem tem pelo menos 1000 × 640.

:::info[Não há leitura de texto nem comparação de nomes]
O LabFlow não lê o documento, não extrai um nome nem uma data, e não compara nenhum dos dois com o seu perfil. Dizer outra coisa seria descrever uma verificação que não é feita.
:::

### Ninguém vê o documento aqui {/* #nobody-views-the-document-here */}

Um documento enviado é guardado como **objeto privado**, e o identificador de armazenamento **não pode ser lido pelo navegador de jeito nenhum**: nem pelo seu, nem pelo de ninguém. A página promete que ninguém o vê aqui, nem você nem outra pessoa, e é o modelo de permissões que torna isso verdade, em vez de uma política que ninguém consegue conferir.

Uma pessoa da equipe do LabFlow que revisa abre o documento no servidor, e essa abertura é registrada: veja [a fila de revisão](./platform-administration.md#the-review-queue).

A sua função não é definida aqui. Um gerente a dá a você em [usuários e acesso](./users-and-access.md), e [quais mensagens você recebe](./email-notifications.md) depende dela.
