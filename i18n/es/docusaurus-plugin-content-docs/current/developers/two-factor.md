---
sidebar_position: 7
slug: /developers/two-factor/
sidebar_label: "Dos factores"
title: "Inicio de sesión con dos factores y códigos de recuperación"
description: "Los dos factores en LabFlow: un código de autenticación tras iniciar sesión, diez códigos de recuperación, recordar un navegador siete días y quién lo escribe siempre."
keywords:
  - API de LabFlow
  - API de laboratorio
image: /img/labflow-social-card.png
---

# Dos factores

**Un código de seis dígitos de una aplicación de autenticación después de iniciar sesión.** El personal lo activa en
**Configuración → Seguridad**; los pacientes, en **Inicio de sesión y aplicaciones**.

## Códigos de recuperación {/* #recovery-codes */}

Después de un código nuevo, LabFlow crea diez códigos de recuperación y los muestra una sola vez. Cada uno le permite
entrar una vez sin el teléfono. Al usar uno, se le envía un correo.

## Recordar este navegador {/* #remember-this-browser */}

En la pantalla del código puede marcar **Recordar este navegador durante 7 días**; está apagado a menos que lo marque.
Un navegador recordado nunca cuenta para firmar un informe, para volver a mostrar una clave ni para las páginas de administración.

## Quién tiene que escribir un código {/* #who-must-enter-a-code */}

- **Administradores de la plataforma:** en cada sesión, antes de cualquier página de administración.
- **Propietarios y gerentes de laboratorio:** de nuevo en las páginas de administración del laboratorio.
- **Quien firma un informe:** un código nuevo por cada firma (21 CFR Parte 11).

## ¿Perdió el teléfono y los códigos? {/* #lost-your-phone-and-your-codes */}

Contacte a la asistencia de su laboratorio o a la de LabFlow. Después de dos comprobaciones independientes, la
asistencia desactiva los dos factores y cita una referencia, y LabFlow le envía un correo.
