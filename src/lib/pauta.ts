import { usePersistent } from './storage';

export interface PautaItem { key: string; name: string; sets: string; reps: string; rest: string; freq: string; notes: string; steps: string[] }
export interface Pauta { id?: string; patient: string; date: string; professional: string; notes: string; items: PautaItem[] }

export const emptyPauta = (): Pauta => ({ patient: '', date: new Date().toISOString().slice(0, 10), professional: '', notes: '', items: [] });

export function usePauta() {
  return usePersistent<Pauta>('pauta', emptyPauta());
}
export function useSavedPautas() {
  return usePersistent<Pauta[]>('pautas', []);
}
