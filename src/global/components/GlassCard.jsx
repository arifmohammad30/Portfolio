import { useRef } from 'react';
import { useGlassCardTilt } from '../hooks/useGlassCardTilt';

const GlassCard = ({ number, titleLines, children, className = '', disableTilt = false }) => {
  const cardRef = useRef(null);
  const { handleMouseMove, handleMouseLeave } = useGlassCardTilt(cardRef, disableTilt);

  return (
    <div
      className={`glass-panel ${className}`.trim()}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {number && (
        <div className="l2-header">
          <span className="l2-number">{number}</span>
          <hr className="l2-line" />
        </div>
      )}
      {titleLines && (
        <h2>
          {titleLines.map((line, i) => (
            <span key={i}>
              {line.split(/\s+/).filter(Boolean).map((word, j) => (
                <span key={j}>
                  <span className="c-word">{word}</span>{' '}
                </span>
              ))}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h2>
      )}
      {children}
    </div>
  );
};

export default GlassCard;
