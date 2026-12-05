import { memo } from 'react';
import { aboutData } from '../api/aboutData';

const renderAttrIcon = (type) => {
  switch (type) {
    case 'share':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      );
    case 'cube':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'sparkle':
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" />
        </svg>
      );
  }
};

const AboutHeader = memo(() => {
  return (
    <div className="about-header-col">
      <div className="about-tag">
        <span className="tag-number">{aboutData.sectionNumber}</span>
        <span className="tag-line" aria-hidden="true"></span>
        <span className="tag-label">{aboutData.sectionLabel}</span>
      </div>

      <h2 className="about-main-title">
        Engineer <span className="title-dot dot-orange" aria-hidden="true">•</span> Innovator{' '}
        <span className="title-dot dot-red" aria-hidden="true">•</span>
        <br />
        Creator
      </h2>

      <p className="about-bio-text">{aboutData.paragraph}</p>

      {aboutData.philosophy && <p className="about-philosophy">{aboutData.philosophy}</p>}

      <div className="about-personal-attributes">
        {aboutData.personalAttributes.map((attr) => (
          <div
            key={attr.id}
            className="attribute-card"
            style={{
              '--card-color': attr.color,
              '--card-bg': attr.bgTint,
              '--card-border': attr.borderColor
            }}
          >
            <div className="attr-icon">{renderAttrIcon(attr.iconType)}</div>
            <div className="attr-info">
              <h3>{attr.title}</h3>
              <p>{attr.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

AboutHeader.displayName = 'AboutHeader';

export default AboutHeader;
