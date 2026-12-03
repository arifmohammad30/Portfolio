import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Navbar from './global/components/Navbar';
import HeroPage from './features/hero/pages/HeroPage';
import AboutPage from './features/about/pages/AboutPage';
import ProjectsSection from './features/resume/components/ProjectsSection';
import SkillsSection from './features/resume/components/SkillsSection';
import EducationSection from './features/resume/components/EducationSection';
import ContactSection from './features/resume/components/ContactSection';
import { useLenisScroll } from './global/hooks/useLenisScroll';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function App() {
  const appRef = useRef(null);
  useLenisScroll();

  useGSAP(() => {
    const sections = gsap.utils.toArray('.simple-section');
    sections.forEach((section) => {
      const header = section.querySelector('.simple-section-header');
      const items = section.querySelectorAll('.simple-card, .contact-minimal-box');

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true
            }
          }
        );
      }

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true
            }
          }
        );
      }
    });
  }, { scope: appRef });

  return (
    <div id="app" ref={appRef}>
      <Navbar />
      <HeroPage />
      <AboutPage />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </div>
  );
}

export default App;
