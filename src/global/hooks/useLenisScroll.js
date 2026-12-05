import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, setLenisInstance } from '../utils/scrollUtils';

const CHAPTER_SELECTOR = '.simple-section[id]';
const DETENT_WINDOW_MS = 210;
const SECTION_COOLDOWN_MS = 1400;
const IDLE_SETTLE_DELAY_MS = 170;
const IDLE_SETTLE_RANGE_PX = 90;

export const useLenisScroll = () => {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    if (prefersReducedMotion()) {
      return undefined;
    }

    const cooldownUntil = new Map();
    let activeDetentUntil = 0;
    let settleTimer = null;

    const scheduleIdleSettle = (lenis) => {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (lenis.isStopped) return;
        const sections = document.querySelectorAll(CHAPTER_SELECTOR);
        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          if (Math.abs(rect.top) <= IDLE_SETTLE_RANGE_PX && Math.abs(rect.top) > 5) {
            lenis.scrollTo(section, {
              duration: 0.45,
              lock: false
            });
            break;
          }
        }
      }, IDLE_SETTLE_DELAY_MS);
    };

    const lenis = new Lenis({
      duration: 1.22,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.84,
      touchMultiplier: 1,
      infinite: false,
      virtualScroll: (data) => {
        const isWheel = typeof WheelEvent !== 'undefined' && data.event instanceof WheelEvent;
        if (!isWheel || Math.abs(data.deltaY) < 1) {
          return true;
        }

        const now = performance.now();
        const sections = document.querySelectorAll(CHAPTER_SELECTOR);

        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          const inEntryBand = rect.top > -45 && rect.top < 115;
          const nextAllowed = cooldownUntil.get(section.id) || 0;

          if (inEntryBand && now >= nextAllowed) {
            cooldownUntil.set(section.id, now + SECTION_COOLDOWN_MS);
            activeDetentUntil = now + DETENT_WINDOW_MS;
            break;
          }
        }

        if (now < activeDetentUntil) {
          data.deltaY *= 0.22;
        }

        scheduleIdleSettle(lenis);
        return true;
      }
    });

    setLenisInstance(lenis);

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (settleTimer) clearTimeout(settleTimer);
      lenis.destroy();
      gsap.ticker.remove(raf);
      setLenisInstance(null);
    };
  }, []);
};

