---
sidebar_position: 6
slug: /developers/calendar-feed/
sidebar_label: "Suscripción de calendario"
title: "Suscripción de calendario para visitas y equipos"
description: "Suscriba su calendario a LabFlow: los pacientes reciben sus visitas como 'LabFlow visit' y el personal, las fechas de calibración y mantenimiento. Solo lectura."
keywords:
  - API de LabFlow
  - API de laboratorio
image: /img/labflow-social-card.png
---

# Suscripción de calendario

**Un calendario de solo lectura que su aplicación de calendario mantiene al día.** Los pacientes reciben sus visitas
reservadas, cada una con el único título *LabFlow visit*, sin la prueba ni la dirección. El personal recibe las fechas
de calibración y mantenimiento de los equipos de su laboratorio.

Cree una en **Inicio de sesión y aplicaciones** o en **Configuración → Aplicaciones y asistentes**, copie su dirección y
suscríbase desde Google Calendar (**Desde URL**), Outlook (**Suscribirse desde la web**) o Calendario de Apple
(**Nueva suscripción a calendario**).

La dirección lleva su propia clave `lf_cal_`, que solo lee esa suscripción: trátela como una clave. **Quitar** la
detiene de inmediato.
