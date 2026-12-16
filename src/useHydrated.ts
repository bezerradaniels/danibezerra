import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** false no HTML do build e durante a hidratação; true depois que o React assume. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
