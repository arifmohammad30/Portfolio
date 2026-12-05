import { heroData } from '../api/heroData';
import { scrollToTarget } from '../../../global/utils/scrollUtils';

const renderWords = (line) =>
  line.split(/\s+/).filter(Boolean).map((word, idx, arr) => (
    <span key={`${word}-${idx}`}>
      <span className="c-word">{word}</span>
      {idx < arr.length - 1 ? ' ' : ''}
    </span>
  ));

const HeroHeader = () => {
  const handleButtonClick = (e, href) => {
    if (!href || !href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target, { immediate: false });
  };

  return (
    <div className="content" id="hero-content">
      <div className="hero-text-wrapper">
        <div className="hero-top-group">
          <p className="super-title">{heroData.superTitle}</p>

          <div className="hero-title-container" style={{ position: 'relative' }}>
            <h1 className="hero-title-main" id="hero-title-main">
              {renderWords(heroData.titleLine1)}
              <br />
              {renderWords(heroData.titleLine2)}
            </h1>
            <p className="hero-title-journey" id="hero-title-journey" aria-hidden="true">
              {renderWords(heroData.journey.title)}
              <br />
              <span className="journey-sub c-word">{heroData.journey.subtitle}</span>
            </p>
          </div>
        </div>

        <div className="hero-bottom-group">
          <p className="subtitle-roles">
            {heroData.roles[0]}
            <br />
            {heroData.roles[1]}
          </p>
          <div className="hero-buttons">
            {heroData.buttons.map((btn) => (
              <a
                key={btn.href}
                href={btn.href}
                onClick={(e) => handleButtonClick(e, btn.href)}
                className={`hero-btn ${btn.type}`}
              >
                {btn.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <div className="mouse"></div>
      </div>
    </div>
  );
};

export default HeroHeader;
