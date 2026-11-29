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
| **Mis archivos** | Todo lo que subes queda guardado **solo en tu dispositivo**, funciona sin internet y no necesita cuenta ni código. |
| **IA (Gemini)** | Al subir un archivo de Materia (PDF, imagen, Word, PowerPoint, texto o audio) se genera, en español e inglés: resumen, puntos importantes, preguntas, casos clínicos y fármacos. Las preguntas se suman al Quiz. Cada persona usa su propia clave gratuita de Gemini. |
| **Personal** | Favoritos, notas, buscador global y respaldo (exportar e importar). |

## Publicar (GitHub Pages)

1. El repositorio debe ser **público** para usar GitHub Pages gratis.
2. En GitHub, ve a **Settings → Pages → Source: GitHub Actions**.
3. Cada `push` publica la app automáticamente en `https://<usuario>.github.io/Kine-app/`. El workflow está en `.github/workflows/deploy.yml`.

## IA con Gemini (gratis)

1. Entra a <https://aistudio.google.com/apikey> con tu cuenta de Google y pulsa **Create API key**.
2. En GoKine: **Ajustes → Inteligencia artificial**, pega la clave y pulsa **Probar conexión**.

La clave se guarda solo en tu dispositivo. Los archivos se envían a Google solo cuando se genera el material.

## Respaldo

Como todo queda en el dispositivo, usa **Ajustes → Respaldo completo (con archivos)** para descargar un `.zip`. Para restaurarlo en otro equipo, usa **Importar respaldo**.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

Tecnologías: Vite, React, TypeScript, three.js (3D), pdf.js (PDF), Workbox (offline), idb-keyval (archivos en el dispositivo), fflate (Word/PowerPoint y respaldos) y la API de Gemini.

## Agregar contenido base

El contenido está en `src/content/` (`topics.ts`, `exercises.ts`, `sounds.ts`, `models.ts`, `study.ts`). Cada texto tiene versión `es` y `en`.

## Créditos

- Ruidos respiratorios: [SPRSound](https://github.com/SJTU-YONGFU-RESEARCH-GRP/SPRSound) (Shanghai Children's Medical Center), licencia CC BY 4.0. Son recortes en MP3 normalizados en volumen.
- Fuentes: Inter y Orbitron (SIL Open Font License).

> GoKine es una herramienta de estudio y apoyo. No reemplaza el juicio clínico.
