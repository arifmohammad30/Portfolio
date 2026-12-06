import { useState, useEffect, useCallback } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Film,
  X
} from 'lucide-react';
import {
  artGalleryData,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL
} from '../data/artData';
import { InstagramIcon } from '../../../global/components/SocialIcons';

const resolveArtUrl = (src) =>
  encodeURI(`${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`);

const ROW_ONE = artGalleryData.slice(0, 11);
const ROW_TWO = artGalleryData.slice(11);

const ArtGallerySection = () => {
  const [viewMode, setViewMode] = useState('stream'); // 'stream' | 'grid'
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const isLightboxOpen = lightboxIndex !== null;
  const activeArt = isLightboxOpen ? artGalleryData[lightboxIndex] : null;

  const stepArt = useCallback((delta) => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return (prev + delta + artGalleryData.length) % artGalleryData.length;
    });
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.stop();
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        stepArt(1);
      } else if (e.key === 'ArrowLeft') {
        stepArt(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (typeof window !== 'undefined' && window.lenis) {
        window.lenis.start();
      }
    };
  }, [isLightboxOpen, stepArt]);

  const openById = (id) => {
    const idx = artGalleryData.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const renderFrame = (art, keyPrefix = '') => (
    <button
      key={`${keyPrefix}${art.id}`}
      type="button"
      className="art-frame-card"
      onClick={() => openById(art.id)}
      aria-label={`View ${art.title} in full size`}
    >
      <div className="art-frame-mat">
        <img
          src={resolveArtUrl(art.src)}
          alt={art.title}
          loading="lazy"
          decoding="async"
        />
      </div>
      <span className="art-frame-caption">{art.title}</span>
    </button>
  );

  return (
    <section
      className="simple-section simple-surface-white art-gallery-section"
      id="art-gallery"
    >
      <div className="simple-container">
        <div className="simple-section-header art-header-row">
          <div>
            <div className="about-tag">
              <span className="tag-number">06</span>
              <span className="tag-line" aria-hidden="true"></span>
              <span className="tag-label">ART ATELIER</span>
            </div>
            <h2 className="simple-section-title">Portraits in Graphite</h2>
            <p className="simple-section-subtitle">
              Hand-drawn pencil &amp; charcoal portraits — where engineering precision meets visual art.
            </p>
          </div>

          <div className="art-header-actions">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="art-insta-pill"
              aria-label={`Follow ${INSTAGRAM_HANDLE} on Instagram`}
            >
              <InstagramIcon size={16} />
              <span>{INSTAGRAM_HANDLE}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="art-mode-btn"
              onClick={() => setViewMode((m) => (m === 'stream' ? 'grid' : 'stream'))}
              aria-pressed={viewMode === 'grid'}
            >
              {viewMode === 'stream' ? (
                <>
                  <Grid2x2 size={15} aria-hidden="true" />
                  <span>All ({artGalleryData.length})</span>
                </>
              ) : (
                <>
                  <Film size={15} aria-hidden="true" />
                  <span>Exhibition</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'stream' ? (
        <div className="art-marquee-viewport" aria-label="Portrait exhibition stream">
          <div className="art-marquee-row forward">
            <div className="art-marquee-track">
              {ROW_ONE.map((art) => renderFrame(art, 'r1a-'))}
              {ROW_ONE.map((art) => renderFrame(art, 'r1b-'))}
            </div>
          </div>

          <div className="art-marquee-row reverse">
            <div className="art-marquee-track">
              {ROW_TWO.map((art) => renderFrame(art, 'r2a-'))}
              {ROW_TWO.map((art) => renderFrame(art, 'r2b-'))}
            </div>
          </div>
        </div>
      ) : (
        <div className="simple-container">
          <div className="art-full-grid">
            {artGalleryData.map((art) => renderFrame(art, 'grid-'))}
          </div>
        </div>
      )}

      {isLightboxOpen && activeArt && (
        <div
          className="milestone-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeArt.title} artwork viewer`}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="milestone-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="milestone-lightbox-top">
              <div className="milestone-lightbox-meta">
                <span className="milestone-lightbox-event">{activeArt.title}</span>
                <span className="milestone-lightbox-counter">
                  {lightboxIndex + 1} / {artGalleryData.length}
                </span>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="art-lightbox-insta"
                >
                  <InstagramIcon size={14} />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
              <button
                type="button"
                className="milestone-lightbox-close"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close artwork viewer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="milestone-lightbox-stage">
              <button
                type="button"
                className="milestone-lightbox-arrow prev"
                onClick={() => stepArt(-1)}
                aria-label="Previous artwork"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>

              <img
                key={activeArt.id}
                src={resolveArtUrl(activeArt.src)}
                alt={activeArt.title}
                className="milestone-lightbox-img"
              />

              <button
                type="button"
                className="milestone-lightbox-arrow next"
                onClick={() => stepArt(1)}
                aria-label="Next artwork"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ArtGallerySection;
