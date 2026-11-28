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
  biblioteca: { es: 'Biblioteca', en: 'Library' },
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
  sharedFiles: { es: 'Archivos compartidos', en: 'Shared files' },
  baseContent: { es: 'Contenido base', en: 'Base content' },
  upload: { es: 'Subir', en: 'Upload' },
  uploadFile: { es: 'Subir archivo', en: 'Upload file' },
  uploading: { es: 'Subiendo…', en: 'Uploading…' },
  uploaded: { es: 'Archivo subido.', en: 'File uploaded.' },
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
    es: 'Tus notas, favoritos, tarjetas, pautas y puntajes se guardan solo en este dispositivo. Exporta un respaldo para pasarlos a otro equipo.',
    en: 'Your notes, favorites, cards, plans and scores live only on this device. Export a backup to move them.'
  },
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
    es: 'Lo que subes queda visible para cualquiera con el enlace. No subas datos de pacientes ni material con derechos de autor sin permiso.',
    en: 'Uploads are visible to anyone with the link. Do not upload patient data or copyrighted material without permission.'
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
  recentUploads: { es: 'Últimos archivos compartidos', en: 'Latest shared files' },
  items: { es: 'elementos', en: 'items' },
  setupDone: { es: 'Biblioteca conectada.', en: 'Library connected.' },
  pdfPage: { es: 'Página', en: 'Page' },
  previewNA: {
    es: 'Este tipo de archivo no se puede previsualizar aquí. Descárgalo o ábrelo en Drive.',
    en: 'This file type cannot be previewed here. Download it or open it in Drive.'
  },
  openDrive: { es: 'Abrir en Drive', en: 'Open in Drive' },
  all: { es: 'Todo', en: 'All' },
  link: { es: 'Enlace (YouTube u otro)', en: 'Link (YouTube or other)' },
  orLink: { es: 'o pega un enlace', en: 'or paste a link' },
  needFileOrLink: { es: 'Adjunta un archivo o un enlace.', en: 'Attach a file or a link.' }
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
