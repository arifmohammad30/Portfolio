import { useRef } from 'react';
import HeroCanvas from '../components/HeroCanvas';
import HeroHeader from '../components/HeroHeader';
import { useHeroTimeline } from '../hooks/useHeroTimeline';

const HeroPage = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useHeroTimeline(containerRef, canvasRef);

  return (
    <section className="hero-section" id="home" ref={containerRef}>
      <HeroCanvas canvasRef={canvasRef} />
      <HeroHeader />
    </section>
  );
};

export default HeroPage;
