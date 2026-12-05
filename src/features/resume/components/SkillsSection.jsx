import { useRef, useState, useEffect, useCallback } from 'react';
import { resumeData } from '../data/resumeData';
import {
  Code2,
  BrainCircuit,
  Terminal,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const categoryIcons = {
  development: <Code2 size={16} aria-hidden="true" />,
  'ai-ml': <BrainCircuit size={16} aria-hidden="true" />,
  'languages-tools': <Terminal size={16} aria-hidden="true" />,
  fundamentals: <Layers size={16} aria-hidden="true" />
};

const SkillsSection = () => {
  const trackRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [scrollState, setScrollState] = useState({
    canPrev: false,
    canNext: true
  });
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;

    setScrollState({
      canPrev: current > 4,
      canNext: maxScroll > 4 && current < maxScroll - 4
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector('.simple-skill-card');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 14 : 314;
    el.scrollBy({
      left: direction * step,
      behavior: 'smooth'
    });
  };

  const handleMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    const el = trackRef.current;
    if (!dragStateRef.current.active || !el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.15;
    el.scrollLeft = dragStateRef.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  return (
    <section
      className="simple-section simple-surface-cream skills-section-minimal"
      id="skills"
    >
      <div className="simple-container">
        <div className="simple-section-header skills-header-row">
          <div>
            <div className="about-tag">
              <span className="tag-number">03</span>
              <span className="tag-line" aria-hidden="true"></span>
              <span className="tag-label">TECHNICAL SKILLS</span>
            </div>
            <h2 className="simple-section-title">Skills & Stack</h2>
          </div>

          <div className="skills-scroll-controls">
            <button
              type="button"
              className="skills-arrow-btn"
              onClick={() => scrollByCard(-1)}
              disabled={!scrollState.canPrev}
              aria-label="Scroll skills left"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="skills-arrow-btn"
              onClick={() => scrollByCard(1)}
              disabled={!scrollState.canNext}
              aria-label="Scroll skills right"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className={`skills-horizontal-track ${isDragging ? 'dragging' : ''}`}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          role="region"
          aria-label="Technical skills horizontal list"
          tabIndex={0}
        >
          {resumeData.skillGroups.map((group, idx) => (
            <div key={group.id} className="simple-card simple-skill-card">
              <div className="simple-skill-top">
                <div className="simple-skill-head">
                  <div className="simple-icon-badge">
                    {categoryIcons[group.id]}
                  </div>
                  <h3 className="simple-skill-category">{group.category}</h3>
                </div>
                <span className="simple-skill-index" aria-hidden="true">
                  0{idx + 1}
                </span>
              </div>
              <div className="simple-tags-row">
                {group.items.map((item) => (
                  <span key={item} className="simple-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
