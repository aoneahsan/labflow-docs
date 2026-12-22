---
title: Verificar una licencia
description: "Cómo comprobar una licencia de marca blanca de LabFlow por su clave o por el dominio en que responde la instalación, qué significa cada respuesta y qué no muestra nunca."
keywords:
  - verificar una licencia de LabFlow
  - comprobación de licencia de marca blanca
  - verificación de clave de licencia
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Verificar una licencia

La [página de verificación](https://labflow.aoneahsan.com/verify-license/) comprueba una licencia de dos maneras. La respuesta viene de nuestro servicio de licencias.

**Por clave.** Escriba la clave que venía en el correo de la licencia. Las claves empiezan por `LABFLOW-WL-`.

**Por dominio.** Escriba la dirección en la que responde una instalación, como `app.yourlab.com`. El servicio lee el archivo de licencia en `https://<domain>/.well-known/labflow-white-label-license.json` y comprueba la clave que nombra.

## Quién suele necesitarlo {/* #who-usually-needs-this */}

**Un paciente al que le piden iniciar sesión en una dirección que no conoce.** El sitio de un laboratorio con licencia lleva su propio nombre y sus colores, así que no se parecerá a LabFlow. Al comprobar el dominio sabrá si la licencia nombra a ese laboratorio. No dice nada de la calidad de sus análisis; para eso, pida su certificado de acreditación y compruebe el número con el organismo que lo emitió.

**Un laboratorio al que un revendedor le ofrece LabFlow.** Pida la clave antes de firmar. Compare las plataformas y el final del período de actualizaciones con lo que le dijeron.

**El titular de una licencia que agrega una segunda dirección.** Una sucursal nueva en un dominio nuevo no está cubierta hasta que se agrega a la licencia. Compruébelo aquí antes de imprimirlo en una [etiqueta de muestra o en un informe](../user-guide/labels.md).

## Las respuestas {/* #the-answers */}

| Respuesta | Qué significa |
|---|---|
| Válida | La licencia está activa. |
| Emitida y en preparación | Está pagada, y la instalación todavía no está en línea. |
| Revocada | La licencia ya no está activa. |
| Dominio no cubierto | El dominio sirve un archivo de licencia, pero esa licencia no lo cubre. |
| Sin archivo de licencia | El dominio no sirve ningún archivo de licencia de LabFlow. |
| Sin respuesta | El dominio no respondió por HTTPS en cinco segundos. |

## Qué muestra una respuesta, y qué no muestra nunca {/* #what-an-answer-shows-and-never-shows */}

Muestra para quién es la licencia, sus dominios, sus plataformas y sus fechas. Nunca muestra una dirección de correo, un teléfono ni el precio pagado, y la comprobación nunca lee nada de dentro de una instalación.

A modo de comparación, lo que pueden ver dentro de una instalación los pacientes y el personal del propio laboratorio lo deciden [los laboratorios y la seguridad por filas](../architecture/tenancy-and-rls.md), y ninguna comprobación de licencia pasa por ahí.

## Una instalación cuya licencia no está activa {/* #a-deployment-whose-licence-is-not-active */}

Una instalación con licencia comprueba su propia licencia una vez al iniciarse y otra vez cuando se vuelve a abrir. Si la licencia está revocada, o el dominio no está cubierto, muestra que la licencia no está activa y enlaza aquí. No se elimina nada de lo que contiene. Si no se puede llegar a nuestro servicio de licencias, la instalación sigue funcionando y vuelve a comprobarlo la próxima vez que se inicie.
