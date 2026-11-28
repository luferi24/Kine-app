# Conectar la biblioteca compartida de GoKine (Google Drive)

Esto permite que tú y tus colegas **suban archivos desde la app** (PDF, audios, videos, modelos 3D, etc.) y que todos los vean. Es gratis y toma unos **10 minutos**. Solo lo hace **una persona** (tú, como administrador/a).

Los archivos quedan en una carpeta de **tu** Google Drive llamada `GoKine - Biblioteca`.

---

## Paso 1 — Crear el script

1. Entra a <https://script.google.com> con tu cuenta de Google.
2. Pulsa **Nuevo proyecto**.
3. Arriba a la izquierda, cambia el nombre "Proyecto sin título" por **GoKine**.
4. Borra todo el código que aparece y **pega el contenido completo** del archivo [`Code.gs`](./Code.gs).
5. En las primeras líneas, **cambia los dos códigos**:
   ```js
   const UPLOAD_CODE = 'cambia-este-codigo';   // lo das a quien quieras que pueda SUBIR
   const ADMIN_CODE  = 'cambia-codigo-admin';  // solo para ti: permite ELIMINAR cualquier archivo
   ```
   Usa palabras difíciles de adivinar (por ejemplo `kine-2026-pulmon` y otro distinto para administrador).
6. Guarda con el ícono 💾 (o Ctrl + S).

## Paso 2 — Autorizar y crear la carpeta

1. En la barra superior, en el selector de funciones, elige **`setup`** y pulsa **Ejecutar**.
2. Google pedirá permisos → **Revisar permisos** → elige tu cuenta.
3. Aparecerá "Google no verificó esta app" (es normal: la app eres tú) → **Configuración avanzada** → **Ir a GoKine (no seguro)** → **Permitir**.
4. Abajo verás "Carpeta lista: https://drive.google.com/…". Esa es la carpeta donde se guardarán los archivos.

## Paso 3 — Publicar como aplicación web

1. Arriba a la derecha: **Implementar → Nueva implementación**.
2. En el engranaje ⚙️ junto a "Seleccionar tipo", elige **Aplicación web**.
3. Configura:
   - **Descripción:** GoKine
   - **Ejecutar como:** **Yo** (tu correo)
   - **Quién tiene acceso:** **Cualquier usuario**
4. Pulsa **Implementar** y copia la **URL de la aplicación web** (termina en `/exec`).

## Paso 4 — Conectar la app

1. Abre GoKine → **Ajustes → Biblioteca compartida**.
2. Pega la URL en **URL del servidor**, escribe tu **código para subir** y tu nombre.
3. Pulsa **Probar conexión**. Debe aparecer "✓ Conectado · Código para subir ✓".
4. Pulsa **Copiar enlace de invitación** y envíalo a tus colegas (por WhatsApp, correo, etc.). Al abrirlo, su app queda conectada. Si marcas "Incluir código para subir", también podrán subir archivos.

> **Opcional:** para que *cualquier* persona que abra la app quede conectada sin invitación, pega la URL en `src/config.ts` (`DEFAULT_API_URL`) y vuelve a publicar.

---

## Preguntas frecuentes

**¿Cuánto espacio hay?** El de tu Google Drive (15 GB gratis). Cada archivo puede pesar hasta **25 MB**.

**¿Quién puede ver los archivos?** Cualquiera que tenga el enlace de la app o de la carpeta. **No subas datos de pacientes** ni libros completos con derechos de autor.

**¿Cómo elimino algo?** Quien subió un archivo puede eliminarlo desde su propio teléfono. Tú puedes eliminar cualquiera con el **código de administrador** (botón Eliminar en el archivo).

**Cambié el código, ¿qué hago?** Edita `Code.gs`, guarda y luego **Implementar → Gestionar implementaciones → ✏️ → Versión: Nueva versión → Implementar**. La URL no cambia.

**¿Funciona sin internet?** Ver y abrir archivos requiere conexión la primera vez; después cada archivo abierto queda guardado en el dispositivo y funciona sin internet.

**Error "No autorizado" o la prueba de conexión falla:** revisa que en el paso 3 hayas elegido *Ejecutar como: Yo* y *Quién tiene acceso: Cualquier usuario*, y que la URL termine en `/exec`.
