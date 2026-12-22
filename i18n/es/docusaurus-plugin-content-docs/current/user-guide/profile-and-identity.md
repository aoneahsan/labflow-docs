---
sidebar_position: 13
slug: /user-guide/profile-and-identity
title: Su perfil y la verificación de identidad
description: "Su perfil en LabFlow y la verificación de identidad: qué es suyo y no de un laboratorio, qué verifica cada uno y por qué nadie puede abrir aquí un documento subido."
keywords:
  - verificación de identidad
  - perfil
  - documento de identidad
  - archivo privado
  - verificación por laboratorio
image: /img/labflow-social-card.png
---

# Su perfil y la verificación de identidad

## Su perfil {/* #your-profile */}

**`/profile`** contiene lo que le pertenece a **usted**, no a un laboratorio: nombre, apellido y un teléfono directo. El nombre que se muestra se forma con los dos al guardar.

Su dirección de correo está en la propia cuenta y se cambia desde la cuenta, no aquí.

Lo que pertenece a un laboratorio (su rol, las áreas en las que puede emitir, su cargo) es propio de cada laboratorio y está en la membresía. Vea [usuarios y acceso](./users-and-access.md).

## Verificación de identidad {/* #identity-verification */}

**`/profile/verification`**.

**Cada laboratorio verifica por su cuenta.** Hay un registro de verificación por persona **y por laboratorio**, porque cuando un laboratorio se convence de quién es usted, no lo ha hecho en nombre de otro. Volver a enviar reinicia la revisión en el mismo registro en lugar de abrir uno nuevo.

### Qué se comprueba {/* #what-is-checked */}

Exactamente tres cosas, y son mecánicas:

1. El archivo es de un **tipo admitido** (JPEG, PNG o PDF), determinado por su contenido y no por su nombre.
2. Está **dentro del límite de tamaño** (5 MB).
3. **El archivo se pudo abrir**, y una imagen mide al menos 1000 × 640.

:::info[No hay OCR ni comparación de nombres]
LabFlow no lee el documento, no extrae un nombre ni una fecha y no compara ninguno con su perfil. Decir lo contrario sería describir una comprobación que no se hace.
:::

### Aquí nadie ve el documento {/* #nobody-views-the-document-here */}

Un documento subido se guarda como **objeto privado**, y el navegador **no puede leer en ningún caso** su identificador de almacenamiento: ni el suyo ni el de nadie. La página promete que aquí no hay manera de verlo, ni para usted ni para nadie más, y eso es cierto por el modelo de permisos y no por una norma que nadie pueda comprobar.

Un revisor del equipo de LabFlow abre el documento desde el servidor, y esa apertura queda registrada: vea [la cola de revisión](./platform-administration.md#the-review-queue).

Su rol no se fija aquí. Se lo da un gerente en [usuarios y acceso](./users-and-access.md), y de él depende [qué mensajes recibe](./email-notifications.md).
