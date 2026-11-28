# GoKine

App web de kinesiología con diseño futurista, pensada primero para celular e instalable como app (PWA). Funciona sin internet y está en español e inglés, con modo oscuro y claro.

## Secciones

| Sección | Qué incluye |
|---|---|
| **Materia** | Temas por área (cardiorrespiratorio, neuro, musculoesquelético, pediatría, geriatría, deportiva, suelo pélvico, UCI, vestibular), con referencias. Además, los PDF, Word, PowerPoint e imágenes que suba la comunidad. |
| **Ejercicios** | Fichas con objetivo, indicaciones, contraindicaciones, ejecución, series, repeticiones y descanso, más un video o GIF opcional. Se pueden crear ejercicios nuevos. |
| **Pauta** | Arma una pauta para un paciente con dosificación editable. Se imprime o guarda como PDF, se comparte por WhatsApp y se puede guardar. |
| **Modelos 3D** | Rodilla, pulmones, columna lumbar, encéfalo y oído interno. Se rotan, se acercan, se separan las piezas y se toca una estructura para ver su descripción. También muestra modelos `.glb` subidos. |
| **Ruidos respiratorios** | Biblioteca con grabaciones reales (SPRSound, CC BY 4.0) que muestra la forma de onda y los eventos anotados, más un modo práctica con puntaje y racha. Acepta audios subidos y clasificados por tipo. |
| **Estudio** | Flashcards con repaso espaciado y quiz, ambos con contenido base y la opción de crear contenido propio. |
| **Biblioteca** | Todos los archivos compartidos. Cada archivo abierto queda guardado para usarlo sin internet. |
| **Personal** | Favoritos, notas, buscador global y respaldo (exportar e importar). |

## Publicar (GitHub Pages)

1. El repositorio debe ser **público** para usar GitHub Pages gratis.
2. En GitHub, ve a **Settings → Pages → Source: GitHub Actions**.
3. Cada `push` publica la app automáticamente en `https://<usuario>.github.io/Kine-app/`. El workflow está en `.github/workflows/deploy.yml`.

## Biblioteca compartida

Ver [`apps-script/README.md`](apps-script/README.md). Es un Google Apps Script gratuito que guarda los archivos en tu Google Drive.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

Tecnologías: Vite, React, TypeScript, three.js (3D), pdf.js (PDF), Workbox (offline) e idb-keyval (archivos guardados en el dispositivo).

## Agregar contenido base

El contenido está en `src/content/` (`topics.ts`, `exercises.ts`, `sounds.ts`, `models.ts`, `study.ts`). Cada texto tiene versión `es` y `en`.

## Créditos

- Ruidos respiratorios: [SPRSound](https://github.com/SJTU-YONGFU-RESEARCH-GRP/SPRSound) (Shanghai Children's Medical Center), licencia CC BY 4.0. Son recortes en MP3 normalizados en volumen.
- Fuentes: Inter y Orbitron (SIL Open Font License).

> GoKine es una herramienta de estudio y apoyo. No reemplaza el juicio clínico.
