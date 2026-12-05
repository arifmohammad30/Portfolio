import { useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query using React's `useSyncExternalStore`.
 * @param {string} query
 * @param {boolean} [serverFallback=false]
 * @returns {boolean}
 */
export const useMediaQuery = (query, serverFallback = false) =>
  useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return () => {};
      }
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onStoreChange);
      return () => mq.removeEventListener('change', onStoreChange);
    },
    () => {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return serverFallback;
      }
      return window.matchMedia(query).matches;
    },
    () => serverFallback
  );
