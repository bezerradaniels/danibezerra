import { useEffect, useSyncExternalStore } from 'react';
import { useHydrated } from './useHydrated';

export type Motion = 'on' | 'paused' | 'reduced';

// A mesma chave é lida no <head> do index.html, antes do JS carregar.
const STORAGE_KEY = 'animacoes_pausadas';
const QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

let paused: boolean | null = null;
const listeners = new Set<() => void>();

function getPaused(): boolean {
  if (paused === null) {
    try {
      paused = window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      paused = false;
    }
  }
  return paused;
}

function subscribePaused(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function togglePaused() {
  paused = !getPaused();
  try {
    if (paused) window.localStorage.setItem(STORAGE_KEY, '1');
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sem armazenamento, a pausa vale só para esta visita.
  }
  listeners.forEach((listener) => listener());
}

export function useMotion() {
  const hydrated = useHydrated();
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const isPaused = useSyncExternalStore(subscribePaused, getPaused, () => false);
  const motion: Motion = reduced ? 'reduced' : isPaused ? 'paused' : 'on';

  useEffect(() => {
    if (hydrated) document.documentElement.dataset.motion = motion;
  }, [hydrated, motion]);

  return { motion, togglePaused };
}
