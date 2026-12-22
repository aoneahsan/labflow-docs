---
sidebar_position: 3
slug: /developers/api/
title: "La API de LabFlow"
description: "La API REST de solo lectura de LabFlow: la dirección base, el archivo OpenAPI 3.1, qué recursos leen pacientes y personal, y cómo se pasa de página con el cursor."
keywords:
  - API de LabFlow
  - API de laboratorio
image: /img/labflow-social-card.png
---

# La API de LabFlow

**Una API REST de solo lectura, descrita por completo en un archivo OpenAPI que se genera a partir del código que ejecuta.**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## Referencia {/* #reference */}

| Archivo | Dirección |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| Lo mismo, en Markdown | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## Recursos {/* #resources */}

Todos los recursos responden solo a `GET`: una lista, y un registro por su identificador.

| Para | Recursos |
|---|---|
| Pacientes | `reports`, `report_results`, `orders`, `my_visits`, `invoices`, `invoice_lines` |
| Personal | `workload`, `qc_materials`, `qc_runs`, `equipment`, `equipment_due`, `stock_items`, `stock_lots`, `tests`, `reference_ranges`, `panels` |

Los recursos del personal se construyen con columnas que no pueden identificar a un paciente: la carga de trabajo
sale como recuentos y mediana de minutos por laboratorio, día y área, nunca como filas sobre una muestra.

## Paginación {/* #pagination */}

Las listas devuelven **20 filas por página** y **50 como máximo**. Cuando hay más, `meta.next_cursor` trae un valor;
devuélvalo como `cursor`. Los límites y los errores están en [Claves de acceso](./authentication.md#rate-limits-and-errors).
