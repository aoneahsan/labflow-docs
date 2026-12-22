---
sidebar_position: 99
slug: /author
sidebar_label: "О LabFlow"
title: "О LabFlow и как связаться с командой"
description: "Кто делает LabFlow и как связаться с командой: контакты, исправления к этим страницам, поддержка проекта, как ссылаться на LabFlow и на каких открытых проектах он держится."
keywords:
  - LabFlow
  - команда LabFlow
  - связаться с LabFlow
  - как цитировать LabFlow
  - ЛИС
image: /img/labflow-social-card.png
---

# О LabFlow

LabFlow — лабораторная информационная система для клинических лабораторий, в которой много лабораторий работают независимо друг от друга. Её придумала, сделала и поддерживает **команда LabFlow**.

## Как связаться с командой LabFlow {/* #contact-the-labflow-team */}

| Способ | |
|---|---|
| **Почта** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **Исправления к документации** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs) — сообщения об ошибках и предложенные правки |
| **Поддержать проект** | [Поддержать LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

Если вы хотите, чтобы LabFlow работал в вашей лаборатории, быстрее всего написать на почту.

## На чём сделан LabFlow {/* #what-labflow-is-built-with */}

React 19 и TypeScript в браузере, один размещённый проект Supabase Postgres за ними и защита на уровне строк как настоящая граница доступа, а не слой проверок в приложении поверх открытой базы. Схема описана на TypeScript, и миграции создаются из неё.

Принципы, на которых она построена, изложены на [страницах об архитектуре](./architecture/overview.md): у каждого значения один источник записи, журналы только дополняются, у результатов есть версии, и на экране нет ни одного числа, которое посчитала не база данных.

## Лицензия {/* #licensing */}

**Репозиторий приложения LabFlow закрытый.** **Репозиторий этой документации открытый**, чтобы её можно было находить в поиске, читать и исправлять, не раскрывая исходный код приложения.

## Как поддержать проект {/* #supporting-the-project */}

1. **Помочь деньгами** — [Поддержать LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow).
2. **Прислать исправление.** Если страница описывает не то, что есть в продукте, это ошибка документации, и о ней стоит написать письмо или оставить сообщение в репозитории. Точность — смысл этого сайта.

## Как ссылаться на LabFlow {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## Благодарности {/* #acknowledgements */}

- **React**, **TanStack** (Query, Router) и **React Aria Components** — среда выполнения, маршруты и данные, основа доступности.
- **Supabase** и **PostgreSQL** — база данных и защита на уровне строк, благодаря которой разделение лабораторий можно доказать, а не только пообещать.
- **D3** — все графики в продукте.
- **LOINC** — без кодов в каталоге название анализа остаётся просто словом.
- **Docusaurus** — то, что вы сейчас читаете.

Все страницы перечислены на [карте сайта](/sitemap), все статьи — в [блоге](/blog), а новые появляются в [ленте](/feed). Лаборатории, которой нужна копия под собственным именем, стоит прочитать, [что входит в лицензию White label](./white-label/what-is-delivered.md) и [как её настраивают](./white-label/setup.md).
