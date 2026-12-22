---
sidebar_position: 6
slug: /developers/calendar-feed/
sidebar_label: "Feed de calendário"
title: "Feed de calendário de visitas e equipamentos"
description: "Assine o LabFlow no seu calendário: pacientes recebem as visitas como 'LabFlow visit', a equipe recebe as datas de calibração e manutenção, só para leitura."
keywords:
  - api do labflow
  - api de laboratório
image: /img/labflow-social-card.png
---

# Feed de calendário

**Um calendário só para leitura que o seu aplicativo de calendário mantém em dia.** Pacientes recebem as visitas agendadas, cada uma com o título *LabFlow visit* e mais nada, sem exame e sem endereço. A equipe recebe as datas previstas de calibração e manutenção dos equipamentos do laboratório.

Crie um em **Acesso e aplicativos** ou em **Configurações → Aplicativos e assistentes**, copie o endereço e assine no Google Agenda (**Do URL**), no Outlook (**Assinar da Web**) ou no Calendário da Apple (**Nova Assinatura de Calendário**).

O endereço leva o seu próprio token `lf_cal_`, que só lê aquele feed: trate-o como uma chave. **Remover** o encerra na hora.
