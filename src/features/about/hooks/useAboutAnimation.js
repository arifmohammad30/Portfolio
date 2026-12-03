import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export const useAboutAnimation = (
  sectionRef,
  setActiveCapabilityId,
  setScrollProgress,
  onScrollInteraction
) => {
  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    const handleProgress = (p, lastProgressRef) => {
      if (Math.abs(p - lastProgressRef.current) > 0.015 && onScrollInteraction) {
        onScrollInteraction();
      }
      lastProgressRef.current = p;

      if (setScrollProgress) {
        setScrollProgress(p);
      }

      if (p < 0.34) {
        setActiveCapabilityId('software');
      } else if (p < 0.67) {
        setActiveCapabilityId('quantum');
      } else {
        setActiveCapabilityId('ai');
      }
    };

    mm.add('(min-width: 1025px)', () => {
      const lastProgressRef = { current: 0 };
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=3600',
          pin: true,
          invalidateOnRefresh: true,
          scrub: 0.25,
          onUpdate: (self) => handleProgress(self.progress, lastProgressRef)
        }
      });
    });

    mm.add('(min-width: 769px) and (max-width: 1024px)', () => {
      const lastProgressRef = { current: 0 };
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'bottom 25%',
          pin: false,
          invalidateOnRefresh: true,
          scrub: 0.25,
          onUpdate: (self) => handleProgress(self.progress, lastProgressRef)
        }
      });
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      mm.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, { scope: sectionRef });
};
