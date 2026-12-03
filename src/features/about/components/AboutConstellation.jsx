import { useState, useRef, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutData } from '../api/aboutData';

const AboutConstellation = ({
  clickedCapabilityId = null,
  scrollProgress = 0,
  onClickNode
}) => {
  const stageRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const renderCapabilityIcon = (type) => {
    switch (type) {
      case 'brain':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
            <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
            <path d="M12 5v13" />
          </svg>
        );
      case 'code':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        );
      case 'atom':
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <path d="M20.2 20.2c2.4-2.4 2.4-6.3 0-8.7L13 4.3a6.15 6.15 0 0 0-8.7 0c-2.4 2.4-2.4 6.3 0 8.7l7.2 7.2a6.15 6.15 0 0 0 8.7 0Z" />
            <path d="M3.8 20.2c-2.4-2.4-2.4-6.3 0-8.7l7.2-7.2a6.15 6.15 0 0 1 8.7 0c2.4 2.4 2.4 6.3 0 8.7l-7.2 7.2a6.15 6.15 0 0 1-8.7 0Z" />
          </svg>
        );
    }
  };

  const handleScrollToPortfolio = (e) => {
    e.preventDefault();
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      if (window.lenis) {
        window.lenis.scrollTo(projectsElem);
      } else {
        projectsElem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const totalCards = aboutData.capabilities.length;
  const angleStep = 360 / totalCards; // 120deg for 3 cards

  // Stepped scroll progression across 3 cards (2 transitions), starting on Software Engineering (index 1 -> 120deg)
  const getSteppedProgress = (p) => {
    const clampedP = Math.min(0.999, Math.max(0, p));
    const transitions = Math.max(1, totalCards - 1);
    const totalZone = 1 / transitions;
    const stepIndex = Math.min(transitions - 1, Math.floor(clampedP / totalZone));
    const localP = (clampedP - stepIndex * totalZone) / totalZone;

    const restRatio = 0.65;
    if (localP <= restRatio) {
      return stepIndex / transitions;
    }
    const t = (localP - restRatio) / (1 - restRatio);
    const easedT = t * t * t * (t * (6 * t - 15) + 10);
    return (stepIndex + easedT) / transitions;
  };

  const steppedP = getSteppedProgress(scrollProgress);
  const scrollRotation = 120 + steppedP * (angleStep * (totalCards - 1));

  // If user clicked a card, rotate smoothly to bring that card to the front
  let currentRotation = scrollRotation;
  if (clickedCapabilityId) {
    const clickedIdx = aboutData.capabilities.findIndex((c) => c.id === clickedCapabilityId);
    if (clickedIdx !== -1) {
      const targetBase = clickedIdx * angleStep;
      const diff = ((targetBase - (scrollRotation % 360) + 540) % 360) - 180;
      currentRotation = scrollRotation + diff;
    }
  }

  let activeCap = aboutData.capabilities[1] || aboutData.capabilities[0];
  let minAbsAngle = 999;

  const cardTransforms = aboutData.capabilities.map((cap, i) => {
    const baseAngle = i * angleStep;
    let relAngle = (baseAngle - currentRotation) % 360;

    if (relAngle > 180) relAngle -= 360;
    if (relAngle < -180) relAngle += 360;

    const absAngle = Math.abs(relAngle);
    if (absAngle < minAbsAngle) {
      minAbsAngle = absAngle;
      activeCap = cap;
    }

    const rad = (relAngle * Math.PI) / 180;
    const sinRad = Math.sin(rad);
    const cosRad = Math.cos(rad);

    // Scale: 0.96 at front, 0.78 at side, 0.60 at back (exact original curve)
    const scale = 0.60 + (cosRad + 1) * 0.18;

    // Opacity: 1.0 at front, 0.675 at side, 0.35 at back (exact original curve)
    const opacity = 0.35 + (cosRad + 1) * 0.325;

    // Blur: 0px at front, max 1.5px at back
    const blurPx = Math.max(0, (1 - cosRad) * 0.75);

    // 3D Orbital Y Rotation: relAngle * 0.38
    const rotateY = relAngle * 0.38;

    // Z Index based on depth
    const zIndex = Math.round((cosRad + 1) * 100);
    const isFront = absAngle < 20;

    return {
      cap,
      sinRad,
      cosRad,
      scale,
      opacity,
      blurPx,
      rotateY,
      zIndex,
      isFront
    };
  });

  const isCompletelyFront = minAbsAngle < 5;

  return (
    <div className="about-constellation-col">
      <div className="constellation-header">
        <h3>MY TECHNICAL WORLD</h3>
        <p>The disciplines I build, research and explore.</p>
      </div>

      <div
        className="skills-3d-cards-stage"
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(var(--stage-perspective, 1200px)) rotateX(${5 - mousePos.y * 0.12}deg) rotateY(${mousePos.x * 0.12}deg)`
        }}
      >
        <div className="cards-3d-track">
          <div className="orbit-track-ring">
            <svg viewBox="0 0 680 220" className="orbit-svg-ellipse">
              <ellipse cx="340" cy="110" rx="320" ry="95" fill="none" stroke="rgba(0, 0, 0, 0.16)" strokeWidth="1.5" strokeDasharray="5 5" />
            </svg>
            <div className="orbit-node node-left" style={{ background: '#10b981' }}></div>
            <div className="orbit-node node-front active-arrow-node" style={{ color: activeCap.color }}>
              ▲
            </div>
            <div className="orbit-node node-right" style={{ background: '#f43f5e' }}></div>
          </div>

          {cardTransforms.map(({ cap, sinRad, cosRad, scale, opacity, blurPx, rotateY, zIndex, isFront }) => (
            <div
              key={cap.id}
              className={`revolving-3d-card ${isFront ? 'active-front' : 'perspective-side'}`}
              onClick={() => onClickNode(cap.id)}
              style={{
                transform: `translate3d(calc(var(--orbit-x, 225px) * ${sinRad}), 0px, calc(var(--orbit-z, 115px) * ${cosRad})) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                filter: `blur(${blurPx}px)`,
                zIndex,
                '--card-theme': cap.color
              }}
            >
              <div className="revolving-card-inner">
                <div className="card-icon-box" style={{ background: `${cap.color}12`, color: cap.color }}>
                  {renderCapabilityIcon(cap.iconType)}
                </div>

                <h4 className="card-title-text" style={{ color: cap.color }}>
                  {cap.title}
                </h4>

                <ul className="card-bullet-points">
                  {cap.details.map((detail, idx) => (
                    <li key={idx}>
                      <span className="bullet-marker-dot" style={{ background: cap.color }}></span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`active-detail-card-panel ${isCompletelyFront ? 'visible-front' : 'hidden-front'}`}
        style={{ '--active-accent': activeCap.color }}
      >
        <div className="floating-detail-header">
          <span className="floating-num" style={{ color: activeCap.color }}>{activeCap.number}</span>
          <h4 className="floating-title" style={{ color: activeCap.color }}>{activeCap.title}</h4>
        </div>
        <p className="floating-desc">
          {activeCap.summary}
        </p>
        {activeCap.relatedWork && (
          <p className="floating-related">{activeCap.relatedWork}</p>
        )}
        <a href="#projects" onClick={handleScrollToPortfolio} className="floating-link" style={{ color: activeCap.color }}>
          View Related Projects &rarr;
        </a>
      </div>
    </div>
  );
};

export default AboutConstellation;
