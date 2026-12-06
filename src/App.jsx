import { useRef, lazy, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import ErrorBoundary from './global/components/ErrorBoundary';
import Navbar from './global/components/Navbar';
import HeroPage from './features/hero/pages/HeroPage';
import AboutPage from './features/about/pages/AboutPage';
import ProjectsSection from './features/resume/components/ProjectsSection';
import SkillsSection from './features/resume/components/SkillsSection';
import EducationSection from './features/resume/components/EducationSection';
import MilestonesSection from './features/milestones/components/MilestonesSection';
import ArtGallerySection from './features/art/components/ArtGallerySection';
import ContactSection from './features/resume/components/ContactSection';
import { useLenisScroll } from './global/hooks/useLenisScroll';
import { useMediaQuery } from './global/hooks/useMediaQuery';
import { prefersReducedMotion } from './global/utils/scrollUtils';

const JourneyPage = lazy(() => import('./features/journey/pages/JourneyPage'));

gsap.registerPlugin(ScrollTrigger, useGSAP);

function App() {
  const appRef = useRef(null);
  const isDesktop = useMediaQuery('(min-width: 992px)', true);

  useLenisScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const sections = gsap.utils.toArray('.simple-section');
      sections.forEach((section) => {
        const header = section.querySelector('.simple-section-header');
        const tagLine = section.querySelector('.about-tag .tag-line');
        const items = section.querySelectorAll('.simple-card, .contact-minimal-box');

        if (tagLine) {
          gsap.fromTo(
            tagLine,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                once: true
              }
            }
          );
        }

        if (header) {
          gsap.fromTo(
            header,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                once: true
              }
            }
          );
        }

        if (items.length > 0) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 22, scale: 0.985 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.58,
              stagger: 0.07,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 74%',
                once: true
              }
            }
          );
        }
      });
    },
    { scope: appRef }
  );

  return (
    <ErrorBoundary>
      <div id="app" ref={appRef}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">
          <HeroPage />
          <AboutPage />
          {isDesktop && (
            <ErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <JourneyPage />
              </Suspense>
            </ErrorBoundary>
          )}
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <MilestonesSection />
          <ArtGallerySection />
          <ContactSection />
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;
