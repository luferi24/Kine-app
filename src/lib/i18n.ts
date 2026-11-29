import type { L, LList, Lang } from './types';

const dict = {
  appTagline: { es: 'Kinesiología integral', en: 'Integrated physiotherapy' },
  home: { es: 'Inicio', en: 'Home' },
  materia: { es: 'Materia', en: 'Study' },
  ejercicios: { es: 'Ejercicios', en: 'Exercises' },
  modelos: { es: 'Modelos 3D', en: '3D Models' },
  modelosShort: { es: '3D', en: '3D' },
  ruidos: { es: 'Ruidos respiratorios', en: 'Lung sounds' },
  ruidosShort: { es: 'Ruidos', en: 'Sounds' },
  estudio: { es: 'Estudio', en: 'Study tools' },
  biblioteca: { es: 'Mis archivos', en: 'My files' },
  buscar: { es: 'Buscar', en: 'Search' },
  favoritos: { es: 'Favoritos', en: 'Favorites' },
  notas: { es: 'Notas', en: 'Notes' },
  pauta: { es: 'Pauta', en: 'Plan' },
  ajustes: { es: 'Ajustes', en: 'Settings' },
  flashcards: { es: 'Flashcards', en: 'Flashcards' },
  quiz: { es: 'Quiz', en: 'Quiz' },
  todas: { es: 'Todas', en: 'All' },
  menu: { es: 'Menú', en: 'Menu' },
  close: { es: 'Cerrar', en: 'Close' },
  back: { es: 'Volver', en: 'Back' },
  save: { es: 'Guardar', en: 'Save' },
  cancel: { es: 'Cancelar', en: 'Cancel' },
  delete: { es: 'Eliminar', en: 'Delete' },
  edit: { es: 'Editar', en: 'Edit' },
  add: { es: 'Agregar', en: 'Add' },
  open: { es: 'Abrir', en: 'Open' },
  download: { es: 'Descargar', en: 'Download' },
  share: { es: 'Compartir', en: 'Share' },
  print: { es: 'Imprimir / PDF', en: 'Print / PDF' },
  references: { es: 'Referencias', en: 'References' },
  source: { es: 'Fuente', en: 'Source' },
  author: { es: 'Autor', en: 'Author' },
  area: { es: 'Área', en: 'Area' },
  section: { es: 'Sección', en: 'Section' },
  title: { es: 'Título', en: 'Title' },
  description: { es: 'Descripción', en: 'Description' },
  file: { es: 'Archivo', en: 'File' },
  optional: { es: 'opcional', en: 'optional' },
  noResults: { es: 'Sin resultados.', en: 'No results.' },
  searchPlaceholder: { es: 'Buscar temas, ejercicios, ruidos…', en: 'Search topics, exercises, sounds…' },
  sharedFiles: { es: 'Mis archivos', en: 'My files' },
  baseContent: { es: 'Contenido base', en: 'Base content' },
  upload: { es: 'Guardar', en: 'Save' },
  uploadFile: { es: 'Agregar archivo', en: 'Add file' },
  uploading: { es: 'Guardando…', en: 'Saving…' },
  uploaded: { es: 'Archivo guardado.', en: 'File saved.' },
  loading: { es: 'Cargando…', en: 'Loading…' },
  offlineReady: { es: 'Disponible sin internet', en: 'Available offline' },
  saveOffline: { es: 'Guardar sin internet', en: 'Save offline' },
  removeOffline: { es: 'Quitar de sin internet', en: 'Remove offline copy' },
  offline: { es: 'Sin conexión', en: 'Offline' },
  notConfigured: {
    es: 'La biblioteca compartida aún no está conectada. Ve a Ajustes → Biblioteca compartida.',
    en: 'The shared library is not connected yet. Go to Settings → Shared library.'
  },
  // ejercicios
  objective: { es: 'Objetivo', en: 'Goal' },
  indications: { es: 'Indicaciones', en: 'Indications' },
  contraindications: { es: 'Contraindicaciones / precauciones', en: 'Contraindications / precautions' },
  execution: { es: 'Ejecución', en: 'How to do it' },
  dosage: { es: 'Dosificación', en: 'Dosage' },
  sets: { es: 'Series', en: 'Sets' },
  reps: { es: 'Repeticiones', en: 'Reps' },
  rest: { es: 'Descanso', en: 'Rest' },
  frequency: { es: 'Frecuencia', en: 'Frequency' },
  level: { es: 'Nivel', en: 'Level' },
  level1: { es: 'Básico', en: 'Basic' },
  level2: { es: 'Intermedio', en: 'Intermediate' },
  level3: { es: 'Avanzado', en: 'Advanced' },
  addToPlan: { es: 'Agregar a pauta', en: 'Add to plan' },
  inPlan: { es: 'En la pauta', en: 'In plan' },
  newExercise: { es: 'Nuevo ejercicio', en: 'New exercise' },
  onePerLine: { es: 'una por línea', en: 'one per line' },
  mediaHint: { es: 'Video o GIF (opcional)', en: 'Video or GIF (optional)' },
  // pauta
  patient: { es: 'Paciente', en: 'Patient' },
  date: { es: 'Fecha', en: 'Date' },
  professional: { es: 'Profesional', en: 'Clinician' },
  generalNotes: { es: 'Indicaciones generales', en: 'General instructions' },
  emptyPlan: {
    es: 'Tu pauta está vacía. Agrega ejercicios desde la sección Ejercicios.',
    en: 'Your plan is empty. Add exercises from the Exercises section.'
  },
  clearPlan: { es: 'Vaciar pauta', en: 'Clear plan' },
  savePlan: { es: 'Guardar pauta', en: 'Save plan' },
  savedPlans: { es: 'Pautas guardadas', en: 'Saved plans' },
  load: { es: 'Cargar', en: 'Load' },
  whatsapp: { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp' },
  // ruidos
  phase: { es: 'Fase', en: 'Phase' },
  pitch: { es: 'Tono', en: 'Pitch' },
  mechanism: { es: 'Mecanismo', en: 'Mechanism' },
  clinical: { es: 'Contexto clínico', en: 'Clinical context' },
  tip: { es: 'Clave para reconocerlo', en: 'Recognition tip' },
  recording: { es: 'Grabación', en: 'Recording' },
  noAudio: {
    es: 'Aún no hay grabación con licencia abierta para este ruido. Puedes subir una.',
    en: 'No open-licence recording yet for this sound. You can upload one.'
  },
  library: { es: 'Biblioteca', en: 'Library' },
  practice: { es: 'Practicar', en: 'Practice' },
  whichSound: { es: '¿Qué ruido es?', en: 'Which sound is it?' },
  correct: { es: '¡Correcto!', en: 'Correct!' },
  incorrect: { es: 'Incorrecto. Era:', en: 'Wrong. It was:' },
  next: { es: 'Siguiente', en: 'Next' },
  score: { es: 'Puntaje', en: 'Score' },
  best: { es: 'Mejor racha', en: 'Best streak' },
  streak: { es: 'Racha', en: 'Streak' },
  play: { es: 'Reproducir', en: 'Play' },
  pause: { es: 'Pausa', en: 'Pause' },
  showEvents: { es: 'Mostrar eventos anotados', en: 'Show annotated events' },
  soundCredit: {
    es: 'Grabaciones pediátricas de SPRSound (Shanghai Children’s Medical Center), licencia CC BY 4.0. Recortes normalizados en volumen.',
    en: 'Paediatric recordings from SPRSound (Shanghai Children’s Medical Center), CC BY 4.0 licence. Clips loudness-normalised.'
  },
  soundType: { es: 'Tipo de ruido', en: 'Sound type' },
  headphones: { es: 'Usa audífonos para escuchar mejor.', en: 'Use headphones for best results.' },
  // 3D
  tapPart: { es: 'Toca una estructura para ver su descripción', en: 'Tap a structure to see its description' },
  parts: { es: 'Estructuras', en: 'Structures' },
  resetView: { es: 'Restablecer vista', en: 'Reset view' },
  schematic: { es: 'Modelo esquemático', en: 'Schematic model' },
  autoRotate: { es: 'Rotación automática', en: 'Auto-rotate' },
  explode: { es: 'Separar', en: 'Explode' },
  partsHint: {
    es: 'Descripción de partes (opcional): una por línea, "NombreDeLaMalla: descripción"',
    en: 'Part descriptions (optional): one per line, "MeshName: description"'
  },
  // estudio
  myCards: { es: 'Mis tarjetas', en: 'My cards' },
  newCard: { es: 'Nueva tarjeta', en: 'New card' },
  front: { es: 'Anverso (pregunta)', en: 'Front (question)' },
  backSide: { es: 'Reverso (respuesta)', en: 'Back (answer)' },
  flip: { es: 'Toca para voltear', en: 'Tap to flip' },
  again: { es: 'Repasar', en: 'Again' },
  good: { es: 'Lo sé', en: 'Got it' },
  cardsDue: { es: 'tarjetas por repasar', en: 'cards to review' },
  done: { es: '¡Listo por ahora!', en: 'All done for now!' },
  restart: { es: 'Reiniciar', en: 'Restart' },
  newQuestion: { es: 'Nueva pregunta', en: 'New question' },
  question: { es: 'Pregunta', en: 'Question' },
  options: { es: 'Alternativas', en: 'Options' },
  correctOption: { es: 'Alternativa correcta', en: 'Correct option' },
  explanation: { es: 'Explicación', en: 'Explanation' },
  startQuiz: { es: 'Comenzar quiz', en: 'Start quiz' },
  questions: { es: 'preguntas', en: 'questions' },
  result: { es: 'Resultado', en: 'Result' },
  // notas
  newNote: { es: 'Nueva nota', en: 'New note' },
  noteOn: { es: 'Mi nota', en: 'My note' },
  notePlaceholder: { es: 'Escribe tu nota…', en: 'Write your note…' },
  noNotes: { es: 'Aún no tienes notas.', en: 'No notes yet.' },
  noFavs: { es: 'Aún no tienes favoritos. Toca la estrella en cualquier contenido.', en: 'No favorites yet. Tap the star on any item.' },
  // ajustes
  language: { es: 'Idioma', en: 'Language' },
  theme: { es: 'Tema', en: 'Theme' },
  themeDark: { es: 'Oscuro', en: 'Dark' },
  themeLight: { es: 'Claro', en: 'Light' },
  themeAuto: { es: 'Automático', en: 'Auto' },
  sharedLibrary: { es: 'Biblioteca compartida', en: 'Shared library' },
  apiUrl: { es: 'URL del servidor (Apps Script)', en: 'Server URL (Apps Script)' },
  uploadCode: { es: 'Código para subir', en: 'Upload code' },
  adminCode: { es: 'Código de administrador', en: 'Admin code' },
  yourName: { es: 'Tu nombre (aparece como autor)', en: 'Your name (shown as author)' },
  testConnection: { es: 'Probar conexión', en: 'Test connection' },
  connected: { es: 'Conectado', en: 'Connected' },
  shareSetup: { es: 'Copiar enlace de invitación', en: 'Copy invite link' },
  shareSetupHint: {
    es: 'Envía este enlace a tus colegas: al abrirlo, su app queda conectada a la biblioteca. Incluye el código para subir si lo marcas.',
    en: 'Send this link to colleagues: opening it connects their app to the library. Includes the upload code if checked.'
  },
  includeCode: { es: 'Incluir código para subir', en: 'Include upload code' },
  copied: { es: 'Copiado', en: 'Copied' },
  backup: { es: 'Respaldo', en: 'Backup' },
  backupHint: {
    es: 'Todo (archivos, material generado, notas, favoritos, tarjetas, pautas y puntajes) se guarda solo en este dispositivo. Exporta un respaldo para no perderlo o pasarlo a otro equipo.',
    en: 'Everything (files, generated material, notes, favorites, cards, plans, scores) lives only on this device. Export a backup to keep it safe or move it.'
  },
  exportFull: { es: 'Respaldo completo (con archivos)', en: 'Full backup (with files)' },
  exportLight: { es: 'Respaldo liviano (sin archivos)', en: 'Light backup (no files)' },
  exportBackup: { es: 'Exportar respaldo', en: 'Export backup' },
  importBackup: { es: 'Importar respaldo', en: 'Import backup' },
  imported: { es: 'Respaldo importado.', en: 'Backup imported.' },
  installApp: { es: 'Instalar app', en: 'Install app' },
  installHint: {
    es: 'En iPhone: botón Compartir → “Agregar a pantalla de inicio”. En Android: menú ⋮ → “Instalar app”.',
    en: 'On iPhone: Share → “Add to Home Screen”. On Android: ⋮ menu → “Install app”.'
  },
  offlineStorage: { es: 'Archivos guardados sin internet', en: 'Files saved offline' },
  clearOffline: { es: 'Borrar archivos sin internet', en: 'Clear offline files' },
  about: { es: 'Acerca de', en: 'About' },
  disclaimer: {
    es: 'GoKine es una herramienta de estudio y apoyo. No reemplaza el juicio clínico ni las guías vigentes de tu institución.',
    en: 'GoKine is a study and support tool. It does not replace clinical judgement or your institution’s current guidelines.'
  },
  privacyWarn: {
    es: 'Tus archivos se guardan solo en este dispositivo. Si activas la IA, el archivo se envía a Google (Gemini) para generar el material. No subas datos identificables de pacientes.',
    en: 'Your files are stored only on this device. If AI is on, the file is sent to Google (Gemini) to generate the material. Do not upload identifiable patient data.'
  },
  confirmDelete: { es: '¿Eliminar definitivamente?', en: 'Delete permanently?' },
  fileTooBig: { es: 'El archivo supera el máximo de 25 MB.', en: 'File exceeds the 25 MB limit.' },
  error: { es: 'Error', en: 'Error' },
  retry: { es: 'Reintentar', en: 'Retry' },
  welcome: { es: 'Bienvenido a GoKine', en: 'Welcome to GoKine' },
  welcomeSub: {
    es: 'Materia, ejercicios, anatomía 3D y auscultación en un solo lugar.',
    en: 'Study notes, exercises, 3D anatomy and auscultation in one place.'
  },
  areas: { es: 'Áreas', en: 'Areas' },
  quickAccess: { es: 'Accesos rápidos', en: 'Quick access' },
  recentUploads: { es: 'Mis últimos archivos', en: 'My latest files' },
  items: { es: 'elementos', en: 'items' },
  setupDone: { es: 'Biblioteca conectada.', en: 'Library connected.' },
  pdfPage: { es: 'Página', en: 'Page' },
  previewNA: {
    es: 'Este tipo de archivo no se puede previsualizar aquí. Ábrelo o descárgalo.',
    en: 'This file type cannot be previewed here. Open or download it.'
  },
  openDrive: { es: 'Abrir en Drive', en: 'Open in Drive' },
  all: { es: 'Todo', en: 'All' },
  link: { es: 'Enlace (YouTube u otro)', en: 'Link (YouTube or other)' },
  orLink: { es: 'o pega un enlace', en: 'or paste a link' },
  needFileOrLink: { es: 'Adjunta un archivo o un enlace.', en: 'Attach a file or a link.' },
  // IA
  ai: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
  aiStudy: { es: 'Material de estudio (IA)', en: 'Study material (AI)' },
  aiGenerate: { es: 'Generar material con IA', en: 'Generate material with AI' },
  aiGenerateHint: {
    es: 'Resumen, puntos importantes, preguntas, casos clínicos y fármacos (español e inglés).',
    en: 'Summary, key points, questions, clinical cases and drugs (Spanish and English).'
  },
  aiRegenerate: { es: 'Volver a generar', en: 'Regenerate' },
  aiPending: { es: 'Generando material con IA… puede tardar 1–2 minutos. Puedes seguir usando la app.', en: 'Generating AI material… may take 1–2 minutes. You can keep using the app.' },
  aiStarted: { es: 'Archivo guardado. Generando material con IA…', en: 'File saved. Generating AI material…' },
  aiDoneToast: { es: 'Material de estudio listo ✓', en: 'Study material ready ✓' },
  aiNoKey: { es: 'Para generar material con IA, agrega tu clave gratuita de Gemini en Ajustes.', en: 'To generate AI material, add your free Gemini key in Settings.' },
  aiUnsupported: { es: 'Este tipo de archivo no se puede analizar con IA (usa PDF, imagen, Word, PowerPoint, texto o audio).', en: 'This file type cannot be analysed (use PDF, image, Word, PowerPoint, text or audio).' },
  aiDisclaimer: { es: 'Generado con IA (Gemini). Puede contener errores: verifica con fuentes confiables.', en: 'AI-generated (Gemini). May contain errors: verify with reliable sources.' },
  summary: { es: 'Resumen', en: 'Summary' },
  keyPoints: { es: 'Puntos importantes', en: 'Key points' },
  cases: { es: 'Casos clínicos', en: 'Clinical cases' },
  drugs: { es: 'Fármacos', en: 'Drugs' },
  drugGroup: { es: 'Grupo', en: 'Class' },
  drugUse: { es: 'Uso', en: 'Use' },
  drugKine: { es: 'Relevancia para la sesión', en: 'Relevance for the session' },
  showAnswer: { es: 'Ver discusión', en: 'Show discussion' },
  noDrugs: { es: 'No se identificaron fármacos relevantes para este tema.', en: 'No relevant drugs identified for this topic.' },
  geminiKey: { es: 'Clave de Gemini (API key)', en: 'Gemini API key' },
  geminiModel: { es: 'Modelo', en: 'Model' },
  geminiHint: {
    es: 'Gratis: entra a aistudio.google.com/apikey con tu cuenta de Google → "Create API key" → cópiala y pégala aquí. Se guarda solo en este dispositivo.',
    en: 'Free: go to aistudio.google.com/apikey with your Google account → "Create API key" → paste it here. Stored only on this device.'
  },
  getKey: { es: 'Obtener clave gratis', en: 'Get a free key' },
  keyOk: { es: 'Clave válida ✓', en: 'Key valid ✓' },
  aiFromFiles: { es: 'Incluir preguntas generadas de mis archivos', en: 'Include questions generated from my files' },
  storageUsed: { es: 'Espacio usado', en: 'Storage used' },
  confirmDeleteFile: { es: '¿Eliminar este archivo y su material generado?', en: 'Delete this file and its generated material?' },
  aiErr_no_key: { es: 'Falta la clave de Gemini (Ajustes).', en: 'Gemini key missing (Settings).' },
  aiErr_invalid_key: { es: 'La clave de Gemini no es válida. Revísala en Ajustes.', en: 'Invalid Gemini key. Check Settings.' },
  aiErr_quota: { es: 'Se alcanzó el límite gratuito de Gemini. Intenta más tarde.', en: 'Gemini free quota reached. Try later.' },
  aiErr_overloaded: {
    es: 'Los servidores de Gemini están saturados en este momento (es temporal). Tu clave sí funciona: intenta de nuevo en unos minutos.',
    en: 'Gemini servers are busy right now (temporary). Your key works: try again in a few minutes.'
  },
  aiErr_network: {
    es: 'No se pudo conectar con Google. Revisa tu internet y, si usas un bloqueador de contenido, VPN o "Relay privado" de iCloud, desactívalo e intenta de nuevo.',
    en: 'Could not reach Google. Check your connection and disable any content blocker, VPN or iCloud Private Relay, then retry.'
  },
  aiErr_truncated_key: {
    es: 'La clave parece incompleta. En AI Studio toca el ícono de copiar 📋 junto a la clave (no copies el texto con "…").',
    en: 'The key looks incomplete. In AI Studio tap the copy icon 📋 next to the key (don’t copy the text with "…").'
  },
  aiErr_model_not_found: { es: 'El modelo no existe. Deja el campo Modelo vacío en Ajustes.', en: 'Model not found. Leave the Model field empty in Settings.' }
} satisfies Record<string, L>;

export type Key = keyof typeof dict;

export function tr(lang: Lang, key: Key): string {
  return dict[key][lang];
}

export function pick(lang: Lang, v: L | string | undefined): string {
  if (!v) return '';
  if (typeof v === 'string') return v;
  return v[lang] || v.es;
}

export function pickList(lang: Lang, v: LList | undefined): string[] {
  if (!v) return [];
  return v[lang]?.length ? v[lang] : v.es;
}
