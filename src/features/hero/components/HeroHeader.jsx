import { heroData } from '../api/heroData';

const HeroHeader = () => {
  const handleButtonClick = (e, href) => {
    if (!href || !href.startsWith('#')) return;
    const targetId = href.slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo(target, { immediate: false });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="content" id="hero-content">
      <div className="hero-text-wrapper">
        <h3 className="super-title">{heroData.superTitle}</h3>
        
        <div className="hero-title-container" style={{ position: 'relative' }}>
          <h1 className="hero-title-main" id="hero-title-main">
            <span className="c-word">Building</span> <span className="c-word">Intelligent</span><br />
            <span className="c-word">Digital</span> <span className="c-word">Products.</span>
          </h1>
          <h1 className="hero-title-journey" id="hero-title-journey">
            <span className="c-word">Unveiling</span> <span className="c-word">The</span> <span className="c-word">Journey.</span><br />
            <span className="journey-sub c-word">Keep scrolling to explore</span>
          </h1>
        </div>

        <p className="subtitle-roles">
          {heroData.roles[0]}<br />{heroData.roles[1]}
        </p>
        <div className="hero-buttons">
          {heroData.buttons.map((btn, idx) => (
            <a
              key={idx}
              href={btn.href}
              onClick={(e) => handleButtonClick(e, btn.href)}
              className={`hero-btn ${btn.type}`}
            >
              {btn.label}
            </a>
          ))}
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="mouse"></div>
      </div>
    </div>
  );
};

export default HeroHeader;
