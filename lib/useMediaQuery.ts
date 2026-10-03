'use client';

import { useSyncExternalStore } from 'react';

/** Devuelve si la media query coincide. En servidor devuelve `serverFallback`. */
export function useMediaQuery(query: string, serverFallback = false) {
  return useSyncExternalStore(
    callback => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', callback);
      return () => mql.removeEventListener('change', callback);
    },
    () => window.matchMedia(query).matches,
    () => serverFallback
  );
}
