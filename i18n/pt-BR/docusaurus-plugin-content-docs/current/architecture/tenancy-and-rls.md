---
sidebar_position: 2
slug: /architecture/tenancy-and-rls
title: Isolamento entre laboratórios e segurança por linha
description: "Como dois laboratórios dividem um banco de dados do LabFlow sem nunca se ver: o vínculo como registro, a função no vínculo e a segurança que nega por padrão."
keywords:
  - banco de dados para vários laboratórios
  - segurança por linha
  - política RLS
  - isolamento entre laboratórios
  - segurança no Postgres
  - negar por padrão
image: /img/labflow-social-card.png
---

# Isolamento entre laboratórios e segurança por linha

Dois laboratórios dividem um banco de dados e nunca veem os pacientes, os pedidos ou os resultados um do outro. **Quem impõe isso é o banco de dados, não o aplicativo.**

## O vínculo é o registro {/* #membership-is-the-record */}

Cada laboratório é um espaço isolado (um *tenant*). A relação de uma pessoa com um deles é uma **linha de vínculo**, que traz a função, o alcance de liberação, quem o concedeu e quando a pessoa esteve ativa pela última vez.

**A função mora no vínculo, nunca no perfil.** Uma pessoa pode trabalhar em dois laboratórios com funções diferentes: patologista em um e responsável pela qualidade em outro é um arranjo comum, não um caso raro. Uma única coluna `role` na pessoa torna isso impossível de representar, e o conserto de costume é copiá-la também para o vínculo; a partir daí as duas discordam, e a autorização é decidida por aquela que a consulta por acaso leu.

## Negar por padrão, em todas as tabelas {/* #deny-by-default-on-every-table */}

Todas as tabelas têm a segurança por linha ligada e uma **política explícita**. Não há regra genérica, nem tabela que possa ser lida porque ninguém escreveu uma política para ela.

Duas regras vêm daí, e as duas são conferidas:

**Uma política precisa poder ser provada pelos filtros da própria consulta.** Uma política que lê o `tenant_id` de uma linha obriga toda lista, contagem e agregação a levar esse filtro. Uma consulta sem ele é recusada, em vez de não devolver nada em silêncio, que é o tipo de falha que parece um banco de dados vazio.

**Toda tabela vem com um bloco de privilégios que fecha quatro papéis do banco.** A segurança por linha decide quais *linhas* quem chama vê; os privilégios de tabela decidem se quem chama pode sequer tocar na tabela, e os padrões do Postgres são mais generosos do que parecem. Os dois são declarados junto com a tabela, e os dois são conferidos no banco de dados em uso, não nos arquivos que deveriam tê-los gravado.

O papel anônimo não tem **nada** em nenhuma relação do aplicativo.

## Leituras que pedem mais do que uma política consegue expressar {/* #reads-that-need-more-than-a-policy-can-express */}

A segurança por linha filtra **linhas, não colunas**. Algumas leituras precisam, com razão, mostrar uma coluna do registro de um colega e não outra: um nome e um e-mail de trabalho, mas não um telefone pessoal.

Essas leituras são **funções**, não consultas diretas à tabela: devolvem exatamente o que a página aprovada mostra, exatamente às funções que a política cita, e limitam o próprio tamanho de página. Isso é mais estreito do que permitir, dentro do mesmo laboratório, a leitura da tabela inteira, que exporia todas as colunas dela.

## O limite de leitura {/* #the-fetch-budget */}

Nenhuma lista busca uma tabela inteira para filtrá-la no navegador. **Vinte linhas por padrão, cinquenta no máximo**, com o banco de dados filtrando, ordenando e contando.

## O que é conferido, e como {/* #what-is-checked-and-how */}

As políticas, as permissões e o estado da segurança por linha são verificados **nos catálogos do próprio banco de dados**, não nos arquivos de migração. Uma migração cujo bloco de privilégios nunca foi aplicado deixa uma tabela com os padrões do Postgres enquanto todos os arquivos do repositório dizem o contrário; isso já aconteceu uma vez aqui, e é por isso que a verificação lê o banco de dados.

Para o lado das pessoas nessas mesmas regras, veja [funções, direitos de liberação e retirada de acesso](../user-guide/users-and-access.md). O quadro mais amplo está na [visão geral da arquitetura](./overview.md).
