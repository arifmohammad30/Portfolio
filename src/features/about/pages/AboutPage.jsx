import { useRef, useState } from 'react';
import AboutHeader from '../components/AboutHeader';
import AboutConstellation from '../components/AboutConstellation';
import AboutMetrics from '../components/AboutMetrics';
import { useAboutAnimation } from '../hooks/useAboutAnimation';

const AboutPage = () => {
  const sectionRef = useRef(null);
  const [scrollActiveId, setScrollActiveId] = useState('software');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [clickedId, setClickedId] = useState(null);

  useAboutAnimation(sectionRef, setScrollActiveId, setScrollProgress, () => setClickedId(null));

  // Active capability precedence: Clicked > Scroll-driven
  const effectiveActiveId = clickedId || scrollActiveId;

  const handleClickNode = (id) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setClickedId(id);
      return;
    }
    setClickedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-wrapper">
        <div className="about-main-grid">
          <AboutHeader />
          <AboutConstellation
            activeCapabilityId={effectiveActiveId}
            clickedCapabilityId={clickedId}
            scrollProgress={scrollProgress}
            onClickNode={handleClickNode}
          />
        </div>
        <AboutMetrics />
      </div>
    </section>
  );
};

export default AboutPage;
