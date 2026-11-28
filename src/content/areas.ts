import type { Area, AreaId } from '../lib/types';

export const AREAS: Area[] = [
  { id: 'cardio', name: { es: 'Cardiorrespiratorio', en: 'Cardiorespiratory' }, short: { es: 'Cardio', en: 'Cardio' }, color: '#22e4ff', icon: 'lungs' },
  { id: 'neuro', name: { es: 'Neurokinesiología', en: 'Neurological' }, short: { es: 'Neuro', en: 'Neuro' }, color: '#a78bfa', icon: 'brain' },
  { id: 'msk', name: { es: 'Musculoesquelético', en: 'Musculoskeletal' }, short: { es: 'MSK', en: 'MSK' }, color: '#34d399', icon: 'bone' },
  { id: 'pedia', name: { es: 'Pediatría', en: 'Paediatrics' }, short: { es: 'Pediatría', en: 'Paeds' }, color: '#fbbf24', icon: 'baby' },
  { id: 'geria', name: { es: 'Geriatría', en: 'Geriatrics' }, short: { es: 'Geriatría', en: 'Geriatrics' }, color: '#fb923c', icon: 'elder' },
  { id: 'deport', name: { es: 'Deportiva', en: 'Sports' }, short: { es: 'Deportiva', en: 'Sports' }, color: '#f472b6', icon: 'run' },
  { id: 'pelvic', name: { es: 'Suelo pélvico', en: 'Pelvic health' }, short: { es: 'Suelo pélvico', en: 'Pelvic' }, color: '#e879f9', icon: 'pelvis' },
  { id: 'uci', name: { es: 'Intensivo / UCI', en: 'Critical care / ICU' }, short: { es: 'UCI', en: 'ICU' }, color: '#f87171', icon: 'icu' },
  { id: 'vestib', name: { es: 'Vestibular', en: 'Vestibular' }, short: { es: 'Vestibular', en: 'Vestibular' }, color: '#60a5fa', icon: 'vestib' }
];

export const areaById = (id: AreaId | string) => AREAS.find((a) => a.id === id) ?? AREAS[0];
