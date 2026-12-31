---
sidebar_position: 89
slug: /changelog
sidebar_label: Registro de cambios
title: "Registro de cambios: qué cambió en LabFlow, y cuándo"
description: "Todas las versiones web de LabFlow desde que se publicó la aplicación rehecha, de la más nueva a la más antigua, y lo que agregó cada una con palabras sencillas."
keywords:
  - registro de cambios de LabFlow
  - notas de versión de LabFlow
image: /img/labflow-social-card.png
---

# Registro de cambios

**La versión rehecha de LabFlow es la aplicación en funcionamiento en [labflow.aoneahsan.com](https://labflow.aoneahsan.com) desde el 24 de agosto de 2026.** Cada entrada es una versión de la aplicación web, con la más nueva primero. La aplicación para Android sigue las mismas versiones; su propio estado está en [La aplicación para Android](./getting-started/android-app.md).

## 1 de enero de 2027: el ID de LabFlow y compartir por secciones {/* #1-january-2027--the-labflow-id-and-sharing-by-section */}

- El paciente tiene un ID de LabFlow para mostrar en recepción. Un laboratorio lo usa para pedir resultados anteriores, y el paciente responde sección por sección. Vea [Su ID de LabFlow](./user-guide/patient-portal.md#your-labflow-id).
- Un laboratorio lo pide desde el registro del paciente y lee los informes emitidos que el paciente eligió. Vea [Pacientes](./user-guide/patients.md#from-other-laboratories).

## 31 de diciembre de 2026: acceso para la familia y resultados desde un archivo {/* #31-december-2026--family-access-and-results-from-a-file */}

- Un paciente puede dejar que un familiar o un cuidador lea sus resultados, y detenerlo cuando quiera. Vea [Alguien de su confianza](./user-guide/patient-portal.md#somebody-you-trust).
- Un laboratorio puede dejar que la madre, el padre o el tutor de un menor lea los informes emitidos de ese menor. Vea [Pacientes](./user-guide/patients.md#a-parent-or-guardian).
- Los resultados pueden entrar desde un archivo CSV o de texto que exporte un analizador. Vea [Registro de resultados](./user-guide/result-entry.md#results-from-an-analysers-file).

## 31 de diciembre de 2026: el informe en papel y una prueba a lo largo del tiempo {/* #31-december-2026--the-report-on-paper-and-a-test-over-time */}

- Los pacientes pueden descargar un informe en PDF, y el personal puede imprimir el mismo archivo. Vea [El portal del paciente](./user-guide/patient-portal.md#reports-and-their-versions).
- Cada PDF lleva un código. Quien tenga el papel puede comprobar en [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/) qué laboratorio lo emitió y si existe una versión más reciente, sin ver ningún nombre ni resultado.
- Al elegir el nombre de una prueba en un informe se ve cómo ha cambiado con el tiempo. Vea [Una prueba a lo largo del tiempo](./user-guide/patient-portal.md#one-test-over-time).
- Junto a **Enviar un SMS**, la ficha del paciente tiene ahora **Enviar por WhatsApp**. Vea [Pacientes](./user-guide/patients.md).

## 29 de diciembre de 2026: la sesión sigue abierta {/* #29-december-2026--staying-signed-in */}

- Ya no se cierra la sesión de nadie por tiempo, salvo que su laboratorio lo pida. El propietario y los gerentes lo eligen en Configuración → Administración: tras 15 minutos, 30 minutos o 2 horas sin actividad, cada día, o cada cierto número de días. En los laboratorios que seguían con los 30 minutos iniciales, ahora está desactivado. Vea [Configuración](./user-guide/settings.md).
- Un navegador recordado omite el código de dos factores durante 30 días en lugar de siete, y la aplicación móvil pide un solo código por inicio de sesión. Cerrar la sesión la termina solo en ese dispositivo. Vea [Dos factores](./developers/two-factor.md).

## 2 de diciembre de 2026: revisión de resultados y afirmaciones públicas {/* #2-december-2026--result-review-and-public-claims */}

- Quien registró un resultado no puede emitirlo; una corrección hecha por una persona vuelve a revisión antes de emitirse.
- Al emitir una corrección se pone en cola un aviso para los profesionales clínicos vinculados. La demostración pública muestra ahora las seis reglas de control de calidad, los siete tipos de evento de custodia, un informe fijo compartido y el límite de diez personas del plan Gratis.

## 20 de noviembre de 2026: conexiones y dos factores {/* #20-november-2026--connections-and-two-factor-sign-in */}

- Otros sistemas disponen de claves de acceso, una API limitada por permisos con un documento OpenAPI, una conexión MCP y webhooks. Vea la [guía para desarrolladores](./developers/index.md).
- El inicio de sesión con dos factores agrega diez códigos de recuperación de un solo uso y la opción de recordar un navegador durante siete días. Las páginas de administración y la firma de informes siguen pidiendo un código nuevo. Vea [Dos factores](./developers/two-factor.md).

## 14 de octubre de 2026: ayuda de IA para el personal {/* #14-october-2026--staff-ai-help */}

- El personal puede preguntar cómo se usa LabFlow y redactar procedimientos (SOP) a partir de notas escritas o dictadas con Speak. Esto no procesa fichas de pacientes. Vea [Ayuda de IA para el personal](./user-guide/ai-help.md).

## 10 de octubre de 2026: pagos con tarjeta {/* #10-october-2026--card-payments */}

- Los propietarios de laboratorios pueden comprar los planes Un laboratorio o Varias sedes en Configuración → Plan y facturación, en la web. El pago se hace en la página del proveedor de pagos. Vea [Configuración](./user-guide/settings.md).

## 27 de septiembre de 2026: correo, velocidad y administración {/* #27-september-2026--email-speed-and-administration */}

- Todos los correos pasaron a un único diseño de marca, con una parte en texto sin formato, y se envían por una única bandeja de salida. Vea [Avisos por correo](./user-guide/email-notifications.md).
- Las páginas públicas se cargan desde HTML ya generado, y la primera pantalla pide menos código.
- Administración de la plataforma: los planes y sus límites, las recompensas por referidos, el acceso de asistencia y los interruptores de la plataforma. Vea [Administración de la plataforma](./user-guide/platform-administration.md).

## 26 de septiembre de 2026: informes, investigación e interoperabilidad {/* #26-september-2026--reporting-research-and-interoperability */}

- Definiciones de informe guardadas, paneles operativos y hallazgos basados en reglas que nombran su regla. Vea [Informes y análisis](./user-guide/analytics.md).
- Estudios de investigación, consentimientos y exportaciones desidentificadas; recuentos de población que ocultan las cohortes pequeñas. Vea [Investigación, salud poblacional y telemedicina](./user-guide/research-population-telemedicine.md).
- HL7 v2 y FHIR R4 exportados e importados como archivos, y el visor de láminas. Vea [Interoperabilidad](./user-guide/interoperability.md).

## 25 de septiembre de 2026: los portales del paciente y del profesional clínico {/* #25-september-2026--the-patient-and-clinician-portals */}

- El portal del paciente: resultados con palabras sencillas, informes fijos, facturas, compartir y dejar de hacerlo. Vea [El portal del paciente](./user-guide/patient-portal.md).
- El portal clínico, las solicitudes de inclusión de laboratorios y Mi laboratorio. Vea [El portal clínico](./user-guide/clinician-portal.md) y [La ficha de un laboratorio y Mi laboratorio](./user-guide/listing-and-my-lab.md).

## 24 de agosto de 2026: se publica la aplicación rehecha {/* #24-august-2026--the-rebuild-goes-live */}

- La aplicación rehecha reemplazó a la anterior en la misma dirección, con las mismas URL públicas.

Lo que todavía falta está en [estado y límites](./roadmap.md). Los cambios de la API y los webhooks tienen [su propio registro](./developers/changelog.md). Las entradas nuevas llegan también al [canal del sitio](/feed), y las anteriores están en [el blog](/blog).
