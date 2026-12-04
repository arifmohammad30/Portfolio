import { useRef } from 'react';
import JourneyCanvas from '../components/JourneyCanvas';
import JourneyContent from '../components/JourneyContent';
import { useJourneyTimeline } from '../hooks/useJourneyTimeline';

const JourneyPage = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useJourneyTimeline(containerRef, canvasRef);

  return (
    <section className="hero-section journey-section" id="journey" ref={containerRef}>
      <JourneyCanvas canvasRef={canvasRef} />
      <JourneyContent />
    </section>
  );
};

export default JourneyPage;
