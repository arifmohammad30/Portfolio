import { useState, useEffect, useCallback } from 'react';
import {
  Calendar,
  MapPin,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Maximize2,
  X
} from 'lucide-react';
import { milestonesData } from '../data/milestonesData';

const resolveAssetUrl = (src) =>
  encodeURI(`${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`);

const MilestonesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);

  const activeMilestone = milestonesData[activeIndex];
  const photos = activeMilestone.photos;
  const activePhoto = photos[activePhotoIndex] || photos[0];

  const selectMilestone = (idx) => {
    setActiveIndex(idx);
    setActivePhotoIndex(0);
    setMobileDetailsOpen(false);
  };

  const stepMilestone = (delta) => {
    const nextIdx = (activeIndex + delta + milestonesData.length) % milestonesData.length;
    selectMilestone(nextIdx);
  };

  const stepPhoto = useCallback(
    (delta) => {
      setActivePhotoIndex((prev) => (prev + delta + photos.length) % photos.length);
    },
    [photos.length]
  );

  useEffect(() => {
    if (!lightboxOpen) return undefined;

    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.stop();
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        stepPhoto(1);
      } else if (e.key === 'ArrowLeft') {
        stepPhoto(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (typeof window !== 'undefined' && window.lenis) {
        window.lenis.start();
      }
    };
  }, [lightboxOpen, stepPhoto]);

  return (
    <section
      className="simple-section simple-surface-cream milestones-section"
      id="milestones"
    >
      <div className="simple-container">
        <div className="simple-section-header">
          <div className="about-tag">
            <span className="tag-number">05</span>
            <span className="tag-line" aria-hidden="true"></span>
            <span className="tag-label">MILESTONES & GLIMPSE</span>
          </div>
          <h2 className="simple-section-title">Journey in Moments</h2>
          <p className="simple-section-subtitle">
            Government demonstrations, national hackathons, quantum bootcamps, and campus leadership.
          </p>
        </div>

        {/* Milestone Selector Timeline */}
        <div
          className="milestones-tabs"
          role="tablist"
          aria-label="Journey milestones"
        >
          {milestonesData.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                id={`milestone-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`milestone-panel-${item.id}`}
                className={`milestone-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => selectMilestone(idx)}
              >
                <span className="milestone-tab-top">
                  <span className="milestone-tab-num">{item.number}</span>
                  <span className="milestone-tab-date">{item.shortDate}</span>
                </span>
                <span className="milestone-tab-title">{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Editorial Showcase */}
        <article
          id={`milestone-panel-${activeMilestone.id}`}
          role="tabpanel"
          aria-labelledby={`milestone-tab-${activeMilestone.id}`}
          className="simple-card milestone-showcase-card"
        >
          <div key={activeMilestone.id} className="milestone-showcase-grid">
            {/* Left: Neatly Aligned Story & Highlights */}
            <div className="milestone-story-col">
              <div className="milestone-meta-row">
                <span className="milestone-category-pill">{activeMilestone.category}</span>
                <span className="milestone-date-pill">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{activeMilestone.date}</span>
                </span>
              </div>

              <h3 className="milestone-title">{activeMilestone.title}</h3>

              <div className="milestone-details-bar">
                <div className="milestone-detail-chip">
                  <UserCheck size={14} aria-hidden="true" />
                  <span>{activeMilestone.role}</span>
                </div>
                <div className="milestone-detail-chip">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{activeMilestone.venue}</span>
                </div>
              </div>

              <div className={`milestone-collapsible-copy ${mobileDetailsOpen ? 'expanded' : ''}`}>
                <p className="milestone-summary">{activeMilestone.summary}</p>

                <ul className="milestone-highlights">
                  {activeMilestone.highlights.map((point) => (
                    <li key={point}>
                      <span className="milestone-bullet-dot" aria-hidden="true"></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="milestone-mobile-toggle"
                aria-expanded={mobileDetailsOpen}
                onClick={() => setMobileDetailsOpen((prev) => !prev)}
              >
                <span>{mobileDetailsOpen ? 'Hide details' : 'Read event highlights'}</span>
                {mobileDetailsOpen ? (
                  <ChevronUp size={15} aria-hidden="true" />
                ) : (
                  <ChevronDown size={15} aria-hidden="true" />
                )}
              </button>

              <div className="milestone-story-footer">
                <div className="milestone-step-controls">
                  <button
                    type="button"
                    className="milestone-nav-btn"
                    onClick={() => stepMilestone(-1)}
                    aria-label="Previous milestone"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <span className="milestone-step-counter">
                    {activeIndex + 1} / {milestonesData.length}
                  </span>
                  <button
                    type="button"
                    className="milestone-nav-btn"
                    onClick={() => stepMilestone(1)}
                    aria-label="Next milestone"
                  >
                    <span>Next</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  className="milestone-expand-text-btn"
                  onClick={() => setLightboxOpen(true)}
                >
                  <Maximize2 size={14} aria-hidden="true" />
                  <span>View all {photos.length} photos</span>
                </button>
              </div>
            </div>

            {/* Right: Featured Photo Stage + Thumbnail Strip */}
            <div className="milestone-gallery-col">
              <div className="milestone-stage-frame">
                <button
                  type="button"
                  className="milestone-stage-trigger"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Open full-size view: ${activePhoto.caption}`}
                >
                  <img
                    key={activePhoto.src}
                    src={resolveAssetUrl(activePhoto.src)}
                    alt={activePhoto.caption}
                    className="milestone-stage-img"
                    style={{ objectPosition: activePhoto.focus || 'center center' }}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="milestone-stage-expand" aria-hidden="true">
                    <Maximize2 size={15} />
                  </span>
                </button>
                <div className="milestone-stage-caption">
                  <span>{activePhoto.caption}</span>
                  <span className="milestone-photo-count">
                    {activePhotoIndex + 1}/{photos.length}
                  </span>
                </div>
              </div>

              <div className="milestone-thumbs-row" role="list" aria-label="Event photos">
                {photos.map((photo, pIdx) => {
                  const isSelected = pIdx === activePhotoIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      className={`milestone-thumb-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => setActivePhotoIndex(pIdx)}
                      aria-label={`Show photo ${pIdx + 1}: ${photo.caption}`}
                      aria-pressed={isSelected}
                    >
                      <img
                        src={resolveAssetUrl(photo.src)}
                        alt=""
                        style={{ objectPosition: photo.focus || 'center center' }}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="milestone-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeMilestone.title} photo gallery`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="milestone-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="milestone-lightbox-top">
              <div className="milestone-lightbox-meta">
                <span className="milestone-lightbox-event">{activeMilestone.title}</span>
                <span className="milestone-lightbox-counter">
                  {activePhotoIndex + 1} / {photos.length}
                </span>
              </div>
              <button
                type="button"
                className="milestone-lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo viewer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="milestone-lightbox-stage">
              <button
                type="button"
                className="milestone-lightbox-arrow prev"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>

              <img
                key={activePhoto.src}
                src={resolveAssetUrl(activePhoto.src)}
                alt={activePhoto.caption}
                className="milestone-lightbox-img"
              />

              <button
                type="button"
                className="milestone-lightbox-arrow next"
                onClick={() => stepPhoto(1)}
                aria-label="Next photo"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>

            <p className="milestone-lightbox-caption">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default MilestonesSection;
