let lenisInstance = null;

/**
 * Registers or clears the active Lenis smooth-scroll instance.
 * @param {import('lenis').default | null} instance
 */
export const setLenisInstance = (instance) => {
  lenisInstance = instance;
  if (typeof window !== 'undefined') {
    if (instance) {
      window.lenis = instance;
    } else {
      delete window.lenis;
    }
  }
};

/**
 * Returns whether the user prefers reduced motion.
 * @returns {boolean}
 */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scrolls to a numeric Y offset or DOM element via Lenis when active,
 * falling back to native scrolling.
 * @param {number | HTMLElement} target
 * @param {{ immediate?: boolean }} [options]
 */
export const scrollToTarget = (target, { immediate = false } = {}) => {
  if (typeof window === 'undefined' || target == null) return;

  const shouldJump = immediate || prefersReducedMotion();

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { immediate: shouldJump });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: shouldJump ? 'instant' : 'smooth'
    });
  } else if (typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({
      behavior: shouldJump ? 'instant' : 'smooth'
    });
  }
};
