import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, setLenisInstance } from '../utils/scrollUtils';

export const useLenisScroll = () => {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    if (prefersReducedMotion()) {
      return undefined;
    }

    let settleTimer = null;

    const scheduleMilestoneBottomSettle = () => {
      if (window.innerWidth < 992) return;
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (lenis.isStopped) return;
        const milestones = document.getElementById('milestones');
        if (!milestones) return;
        const rect = milestones.getBoundingClientRect();
        const deltaToBottom = rect.bottom - window.innerHeight;
        if (Math.abs(deltaToBottom) <= 120 && Math.abs(deltaToBottom) > 4) {
          lenis.scrollTo(Math.max(0, window.scrollY + deltaToBottom), {
            duration: 0.45,
            lock: false
          });
        }
      }, 180);
    };

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1,
      infinite: false
    });

    setLenisInstance(lenis);

    lenis.on('scroll', ScrollTrigger.update);
    lenis.on('virtual-scroll', scheduleMilestoneBottomSettle);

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
