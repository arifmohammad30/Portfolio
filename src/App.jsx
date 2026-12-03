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
  useLenisScroll();

  return (
    <div id="app">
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
