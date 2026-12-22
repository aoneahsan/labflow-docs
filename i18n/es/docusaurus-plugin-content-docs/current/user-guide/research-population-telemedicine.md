---
slug: /user-guide/research-population-telemedicine
title: Investigación, salud poblacional y telemedicina
description: "Tres áreas pequeñas de LabFlow y sus límites: investigación sujeta a consentimiento, recuentos que nunca son una lista y una telemedicina que no ejerce la medicina."
keywords:
  - consentimiento para biobanco
  - exportación desidentificada
  - recuentos de salud poblacional
  - telemedicina en el laboratorio
  - muestras para investigación
image: /img/labflow-social-card.png
---

# Investigación, salud poblacional y telemedicina

Estas tres áreas son pequeñas a propósito, y cada una es un módulo que un administrador de la plataforma puede apagar para todos (vea [Administración de la plataforma](./platform-administration.md#platform-settings-and-maintenance)). Cada una tiene una página con pestañas.

## Investigación {/* #research */}

**`/research/biospecimens`**, **`/research/consents`**, **`/research/analytics`**, **`/research/deidentify`**, **`/research/genomics`**: *“Las muestras que se conservan para investigación, y el consentimiento que le permite conservarlas.”*

- Los **estudios** se agregan en la pestaña Consentimientos, con un código y un título.
- **Conservar una muestra para investigación exige un consentimiento vigente** para ese estudio; de lo contrario, la escritura se rechaza.
- Un consentimiento registra la versión de la hoja informativa que aceptó el paciente. Una retirada se registra como historial, nunca como un borrado.
- Los **recuentos de cohortes** usan una banda de edad, nunca una fecha de nacimiento, y un recuento inferior a cinco no se muestra.
- La **exportación desidentificada** produce un conjunto de datos que un investigador puede llevarse. La clave para volver a identificar se queda en el laboratorio.
- **Genómica** registra una derivación a otro destino y, más tarde, la fecha en que llegó el informe.

## Salud poblacional {/* #population-health */}

**`/population/surveillance`**, **`/population/chronic-care`**, **`/population/sdoh`**, **`/population/vaccinations`**: *“Recuentos, no personas.”* El área responde “cuántos”, nunca “quién”.

- **Vigilancia** cuenta los resultados positivos por semana y por prueba. **LabFlow no presenta informes de enfermedades de declaración obligatoria.**
- **Enfermedades crónicas** cuenta tres cohortes fijas, identificadas por código LOINC (HbA1c, TFGe y LDL en los dos últimos resultados). Una prueba cuenta solo cuando el laboratorio ha asignado su código LOINC.
- La **vista por punto de toma** agrupa solo por punto de toma, nunca por una característica de una persona, y oculta todo recuento inferior a cinco.
- **Serología** cuenta resultados *“compatibles con inmunidad”*, nunca “inmunes”. Qué resultados cuentan se decide prueba por prueba, en el formulario de la prueba.

## Telemedicina {/* #telemedicine */}

**`/telemedicine/consultations`**, **`/telemedicine/education`**, **`/telemedicine/medications`**, **`/telemedicine/symptom-checker`**: *“Cuatro servicios a distancia, y ninguno ejerce la medicina.”*

- **Consultas**: una reserva con un profesional clínico, *“una reserva, no una historia clínica.”* Al cancelarla, la reserva queda registrada y marcada como cancelada; no se avisa a nadie automáticamente.
- **Información**: artículos que explican una prueba, nunca un resultado.
- **Medicamentos**: los que declara el propio paciente, y así se indica, con una nota opcional sobre las pruebas en las que puede interferir un medicamento.
- **Comprobador de síntomas**: la página explica por qué se niega a serlo y señala en su lugar una consulta.

Una muestra que se conserva para un estudio empieza como una [muestra](./specimens.md) corriente, tomada a un [paciente registrado](./patients.md).

**Relacionado:** [Informes y análisis](./analytics.md) · [Cumplimiento y auditoría](./compliance-and-audit.md)
