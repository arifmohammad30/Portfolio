/**
 * Sorts Vite `import.meta.glob` asset module maps numerically by path and returns URLs.
 * @param {Record<string, string>} modules
 * @returns {string[]}
 */
export const getSortedModuleUrls = (modules) =>
  Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((key) => modules[key]);

/**
 * Returns the nearest loaded frame at or before `targetIndex`.
 * @param {HTMLImageElement[]} imgArray
 * @param {number} targetIndex
 * @returns {HTMLImageElement | null}
 */
export const getLoadedFrame = (imgArray, targetIndex) => {
  for (let i = targetIndex; i >= 0; i--) {
    const img = imgArray[i];
    if (img && img.complete && img.naturalWidth > 0) {
      return img;
    }
  }
  return null;
};

/**
 * Tracks a canvas element's CSS display dimensions without forcing layout reflow
 * inside animation `render()` ticks.
 * @param {HTMLCanvasElement} canvas
 * @param {() => void} onResize
 * @returns {{ syncSize: () => void, disconnect: () => void }}
 */
export const observeCanvasSize = (canvas, onResize) => {
  let cachedWidth = 0;
  let cachedHeight = 0;

  const updateDimensions = (cssWidth, cssHeight) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(Math.round(cssWidth || window.innerWidth), 300);
    const height = Math.max(Math.round(cssHeight || window.innerHeight), 300);
    cachedWidth = Math.round(width * dpr);
    cachedHeight = Math.round(height * dpr);
  };

  const syncSize = () => {
    if (cachedWidth === 0 || cachedHeight === 0) {
      const rect = canvas.getBoundingClientRect();
      updateDimensions(rect.width, rect.height);
    }
    if (canvas.width !== cachedWidth || canvas.height !== cachedHeight) {
      canvas.width = cachedWidth;
      canvas.height = cachedHeight;
    }
  };

  const rect = canvas.getBoundingClientRect();
  updateDimensions(rect.width, rect.height);
  syncSize();

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      updateDimensions(width, height);
      syncSize();
      onResize?.();
    });
    resizeObserver.observe(canvas);
  }

  const handleWindowResize = () => {
    const nextRect = canvas.getBoundingClientRect();
    updateDimensions(nextRect.width, nextRect.height);
    syncSize();
    onResize?.();
  };
  window.addEventListener('resize', handleWindowResize);

  return {
    syncSize,
    disconnect: () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', handleWindowResize);
    }
  };
};
