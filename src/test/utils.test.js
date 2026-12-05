import { getSortedModuleUrls, getLoadedFrame } from '../global/utils/canvasUtils';
import { scrollToTarget, setLenisInstance } from '../global/utils/scrollUtils';

describe('canvasUtils', () => {
  it('sorts glob module paths numerically', () => {
    const modules = {
      '../../../assets/images2/frame_10.webp': '/frame_10.webp',
      '../../../assets/images2/frame_2.webp': '/frame_2.webp',
      '../../../assets/images2/frame_1.webp': '/frame_1.webp'
    };

    expect(getSortedModuleUrls(modules)).toEqual([
      '/frame_1.webp',
      '/frame_2.webp',
      '/frame_10.webp'
    ]);
  });

  it('falls back to nearest loaded frame at or before target index', () => {
    const frames = [
      { complete: true, naturalWidth: 1920 },
      { complete: false, naturalWidth: 0 },
      { complete: true, naturalWidth: 0 }
    ];

    expect(getLoadedFrame(frames, 2)).toBe(frames[0]);
    expect(getLoadedFrame([{ complete: false, naturalWidth: 0 }], 0)).toBeNull();
  });
});

describe('scrollUtils', () => {
  afterEach(() => {
    setLenisInstance(null);
    vi.restoreAllMocks();
  });

  it('delegates to registered Lenis instance when available', () => {
    const scrollTo = vi.fn();
    setLenisInstance({ scrollTo });

    scrollToTarget(400, { immediate: true });

    expect(scrollTo).toHaveBeenCalledWith(400, { immediate: true });
  });

  it('falls back to window.scrollTo when Lenis is absent', () => {
    const spy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    scrollToTarget(250, { immediate: false });

    expect(spy).toHaveBeenCalledWith({ top: 250, behavior: 'smooth' });
  });
});
