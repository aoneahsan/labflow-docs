---
sidebar_position: 1
slug: /user-guide/overview
title: Обзор руководства пользователя
description: "Все части LabFlow по страницам: от пациента до выданного результата, управление лабораторией, порталы пациента и врача, аналитика, обмен данными и администрирование."
keywords:
  - руководство пользователя LabFlow
  - рабочий процесс ЛИС
  - экраны LabFlow
  - программа для работы лаборатории
image: /img/labflow-social-card.png
---

# Обзор руководства пользователя

По одной странице на каждую выпущенную часть LabFlow. На каждой указаны адреса, о которых идёт речь, поэтому экранов, которых нет, здесь не описано. Чего ещё нет, сказано на странице [«Состояние и ограничения»](../roadmap.md).

## Клинический стержень {/* #the-clinical-spine */}

Образец можно назначить, взять, зарегистрировать, промаркировать, передать на рабочее место, внести по нему результат, проверить, выдать и исправить. Эти страницы идут тем же путём.

| Страница | О чём |
|---|---|
| [Пациенты](./patients.md) | `/patients`, карточка, правка, выдача номера медицинской карты, объединение дублей |
| [Каталог анализов](./test-catalogue.md) | `/tests`, добавление, просмотр и правка анализа |
| [Панели и референсные диапазоны](./panels-and-reference-ranges.md) | `/tests/panels`, `/reference-ranges`, `/results/personalized-ranges` |
| [Направления](./orders.md) | `/orders` и `/tests/orders`, срочность, состояние направления, импорт направления HL7 |
| [Образцы и цепочка передачи](./specimens.md) | `/samples`, карточка образца, `/samples/register`, `/samples/collections` |
| [Регистрация образцов и рабочее место](./accessioning.md) | `/samples/scan` и приём доставки |
| [Этикетки и штрихкоды](./labels.md) | `/labels` и `/tools/barcode-generator` |
| [Внесение результатов](./result-entry.md) | `/results/entry`, `/results`, карточка результата |
| [Проверка и выдача результатов](./result-review-and-release.md) | `/results/review`, `/results/validation-rules`, эскалации, исправления |
| [Панель](./dashboard.md) | `/dashboard` |

## Управление лабораторией {/* #running-the-laboratory */}

| Страница | О чём |
|---|---|
| [Пользователи и доступ](./users-and-access.md) | `/users`, роли, право выдачи, отзыв и восстановление доступа |
| [Ваш профиль и подтверждение личности](./profile-and-identity.md) | `/profile`, `/profile/verification` |
| [Настройки](./settings.md) | `/settings` и её разделы |
| [Формы](./forms.md) | `/forms`, `/forms/builder`, ответы |
| [Полезные инструменты](./tools.md) | `/tools/calculators`, `/tools/document-scanner` |
| [Расчёты, платежи и страховые требования](./billing.md) | `/billing`, `/billing/payments`, `/billing/claims`, `/billing/reports` |
| [Запасы и оборудование](./inventory-and-equipment.md) | `/inventory`, `/equipment` |
| [Контроль качества](./quality-control.md) | `/quality-control`, `/quality-control/materials`, четыре инструмента `/quality/*` |
| [Соответствие требованиям, журнал аудита и подписи](./compliance-and-audit.md) | `/compliance/*`, `/audit-trail`, `/signatures` |
| [Документы, библиотека СОП и рабочие процессы](./documents-and-workflow.md) | `/files`, `/knowledgebase`, `/workflow` |
| [Помощь ИИ для сотрудников](./ai-help.md) | меню «Справка», `/knowledgebase` |
| [Записи на приём и календарь](./appointments-and-calendar.md) | `/appointments`, `/calendar` |
| [Забор на дому](./home-collection.md) | `/home-collection`, маршруты и отметки с телефона |
| [Записи с выезда](./field-captures.md) | `/samples/field-captures` |
| [Лаборатория в каталоге и «Моя лаборатория»](./listing-and-my-lab.md) | `/apply-lab-owner`, `/my-lab/*`, запросы между врачами и лабораториями |

## Анализ и обмен данными {/* #analysis-and-exchange */}

| Страница | О чём |
|---|---|
| [Отчёты и аналитика](./analytics.md) | `/reports`, `/analytics/*` |
| [Исследования, здоровье населения и телемедицина](./research-population-telemedicine.md) | `/research/*`, `/population/*`, `/telemedicine/*` |
| [Обмен данными](./interoperability.md) | файлы HL7 v2 и FHIR R4, `/emr/connections`, `/integration/*` |
| [Уведомления по почте](./email-notifications.md) | Что отправляется, кому и чего в письме никогда не бывает |

## Порталы и платформа {/* #portals-and-the-platform */}

| Страница | О чём |
|---|---|
| [Портал пациента](./patient-portal.md) | `/portal/*`, ссылка на один отчёт, отзывы |
| [Портал врача](./clinician-portal.md) | `/clinician/*` |
| [Реферальная программа](./referral-programme.md) | `/profile/referrals` |
| [Администрирование платформы](./platform-administration.md) | `/admin/*`, `/maintenance` |

## Два правила, которые действуют везде {/* #two-rules-that-apply-everywhere */}

**У каждого значения один путь записи.** Всё, что система хранит как готовый итог, записывает ровно один механизм, и ни одна роль не может сделать это напрямую. Состояние образца складывается из цепочки его передачи, состояние результата меняет только одна функция перехода. Когда одно поле пишут двумя путями, лабораторная система начинает противоречить сама себе.

**Ничего не удаляется.** Отозванное членство, отклонённый образец, снятый анализ, заменённый результат и объединённая карточка пациента по-прежнему существуют. Если запись исчезла, лаборатория уже не сможет объяснить, что произошло.

Тема для вас новая? Начните со статьи [«Что такое ЛИС»](/blog/what-is-a-lims). Все страницы есть и на [карте сайта](/sitemap), где работает поиск.
