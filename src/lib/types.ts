export type Lang = 'es' | 'en';
export type L = { es: string; en: string };
export type LList = { es: string[]; en: string[] };

export type AreaId =
  | 'cardio' | 'neuro' | 'msk' | 'pedia' | 'geria' | 'deport' | 'pelvic' | 'uci' | 'vestib';

export interface Area { id: AreaId; name: L; short: L; color: string; icon: string }

export interface TopicSection { h: L; body: L }
export interface Topic {
  id: string; area: AreaId; title: L; summary: L;
  sections: TopicSection[]; refs: string[]; tags?: string[];
}

export type LS = string | L;
export interface Dosage { sets: LS; reps: LS; rest: LS; freq?: L }
export interface Exercise {
  id: string; area: AreaId; name: L; objective: L;
  indications: LList; contraindications: LList; steps: LList;
  dosage: Dosage; level: 1 | 2 | 3; media?: string; refs?: string[];
  /** si viene de la biblioteca compartida */
  remoteFileId?: string; author?: string;
}

export interface SoundClip { src: string; events: [number, number, string][]; note?: L }
export interface LungSound {
  id: string; name: L; family: 'normal' | 'cas' | 'das' | 'mixed' | 'other';
  phase: L; pitch: L; description: L; mechanism: L; clinical: L; tip: L;
  clips: SoundClip[];
}

export interface ModelPart { id: string; name: L; desc: L }
export interface Model3D {
  id: string; area: AreaId; name: L; description: L; builder?: string; parts: ModelPart[];
  remoteFileId?: string; partsText?: string;
}

export interface Flashcard { id: string; area: AreaId; front: L; back: L; custom?: boolean }
export interface QuizQ {
  id: string; area: AreaId; q: L; options: LList; answer: number; why: L; custom?: boolean;
}

/** Elemento de la biblioteca compartida (Apps Script / Drive). */
export type Section = 'materia' | 'ejercicios' | 'modelos' | 'ruidos';
export interface RemoteItem {
  id: string;
  section: Section;
  area: AreaId;
  title: string;
  description?: string;
  source?: string;
  author?: string;
  fileId?: string;
  fileName?: string;
  mime?: string;
  size?: number;
  link?: string;
  /** datos extra según sección: ejercicio estructurado, tipo de ruido, partes 3D */
  extra?: Record<string, unknown>;
  createdAt: string;
  ownerHash?: string;
  /** Material de estudio generado con IA */
  ai?: AiState;
}

export interface AiQuestion { q: L; options: LList; answer: number; why: L }
export interface AiCase { title: L; presentation: L; questions: LList; discussion: L }
export interface AiDrug { name: string; group: L; use: L; kine: L }
export interface AiStudy {
  summary: L;
  keyPoints: L[];
  questions: AiQuestion[];
  cases: AiCase[];
  drugs: AiDrug[];
}
export interface AiState {
  status: 'pending' | 'done' | 'error';
  data?: AiStudy;
  error?: string;
  model?: string;
  updatedAt: string;
}
