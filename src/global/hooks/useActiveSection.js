import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTarget } from '../utils/scrollUtils';

export const useActiveSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const jumpTimerRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-40% 0px -60% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScrollBottom = () => {
      if (window.scrollY < 50) {
        setActiveSection('home');
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScrollBottom, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      if (jumpTimerRef.current) {
        clearTimeout(jumpTimerRef.current);
      }
    };
  }, []);

  const jumpInstantly = (targetPos) => {
    scrollToTarget(targetPos, { immediate: true });

    if (jumpTimerRef.current) {
      clearTimeout(jumpTimerRef.current);
    }

    jumpTimerRef.current = setTimeout(() => {
      ScrollTrigger.update();
      ScrollTrigger.getAll().forEach((t) => {
        const tween = t.getTween();
        if (tween) tween.progress(1);
      });
    }, 10);
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    if (targetId === 'home') {
      jumpInstantly(0);
    } else {
      const section = document.getElementById(targetId);
      if (section) {
        const st = ScrollTrigger.getAll().find(
          (t) => t.trigger === section || (t.trigger && t.trigger.id === targetId)
        );
        let targetPos = st && st.pin ? st.start : section;
        if (targetId === 'milestones' && window.innerWidth >= 992) {
          const rect = section.getBoundingClientRect();
          targetPos = Math.max(0, window.scrollY + rect.bottom - window.innerHeight);
        }
        jumpInstantly(targetPos);
      }
    }
    setActiveSection(targetId);
    setIsMenuOpen(false);
  };

  return {
    isMenuOpen,
    setIsMenuOpen,
    activeSection,
    handleNavClick
  };
};
