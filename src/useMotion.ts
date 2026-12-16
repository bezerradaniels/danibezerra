import { useEffect, useState, useSyncExternalStore } from 'react';

export type Motion = 'on' | 'paused' | 'reduced';

const STORAGE_KEY = 'animacoes_pausadas';
const query = window.matchMedia('(prefers-reduced-motion: reduce)');

function subscribe(onChange: () => void) {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function readPaused(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function useMotion() {
  const reduced = useSyncExternalStore(subscribe, () => query.matches);
  const [paused, setPaused] = useState(readPaused);
  const motion: Motion = reduced ? 'reduced' : paused ? 'paused' : 'on';

  useEffect(() => {
    document.documentElement.dataset.motion = motion;
  }, [motion]);

  useEffect(() => {
    try {
      if (paused) window.localStorage.setItem(STORAGE_KEY, '1');
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Sem armazenamento, a pausa vale só para esta visita.
    }
  }, [paused]);

  return { motion, togglePaused: () => setPaused((value) => !value) };
}
