import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const useAboutAnimation = (
  sectionRef,
  setActiveCapabilityId,
  setScrollProgress,
  onScrollInteraction
) => {
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      const handleProgress = (p, stateRef) => {
        if (Math.abs(p - stateRef.lastInteraction) > 0.015 && onScrollInteraction) {
          onScrollInteraction();
          stateRef.lastInteraction = p;
        }

        if (
          setScrollProgress &&
          (Math.abs(p - stateRef.lastProgress) >= 0.002 || p === 0 || p === 1)
        ) {
          stateRef.lastProgress = p;
          setScrollProgress(p);
        }

        const nextCapId = p < 0.34 ? 'software' : p < 0.67 ? 'quantum' : 'ai';
        if (nextCapId !== stateRef.lastCapId) {
          stateRef.lastCapId = nextCapId;
          setActiveCapabilityId(nextCapId);
        }
      };

      mm.add('(min-width: 1025px)', () => {
        const stateRef = { lastInteraction: 0, lastProgress: -1, lastCapId: 'software' };
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=3600',
            pin: true,
            invalidateOnRefresh: true,
            scrub: 0.25,
            onUpdate: (self) => handleProgress(self.progress, stateRef)
          }
        });
      });

      mm.add('(min-width: 769px) and (max-width: 1024px)', () => {
        const stateRef = { lastInteraction: 0, lastProgress: -1, lastCapId: 'software' };
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 25%',
            pin: false,
            invalidateOnRefresh: true,
            scrub: 0.25,
            onUpdate: (self) => handleProgress(self.progress, stateRef)
          }
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef }
  );
};
