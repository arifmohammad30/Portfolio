import { useState, useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { GithubIcon } from '../../../global/components/SocialIcons';
import { useMediaQuery } from '../../../global/hooks/useMediaQuery';

const ProjectsSection = () => {
  const isMobile = useMediaQuery('(max-width: 768px)', false);
  const isTablet = useMediaQuery('(max-width: 1024px)', false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedHeight, setExpandedHeight] = useState(null);
  const gridRef = useRef(null);
  const refreshTimerRef = useRef(null);

  const initialVisibleCount = isMobile ? 2 : isTablet ? 2 : 3;
  const hasOverflow = resumeData.projects.length > initialVisibleCount;

  useEffect(() => {
    const updateHeight = () => {
      if (gridRef.current && gridRef.current.scrollHeight > 0) {
        setExpandedHeight(gridRef.current.scrollHeight);
      }
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [isMobile, isTablet, isExpanded]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
    refreshTimerRef.current = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 520);

    return () => {
      cancelAnimationFrame(rafId);
      if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
    };
  }, [isExpanded]);

  const shellStyle =
    isExpanded && expandedHeight
      ? { maxHeight: `${expandedHeight}px` }
      : undefined;

  return (
    <section
      className="simple-section simple-surface-white projects-section"
      id="projects"
    >
      <div className="simple-container">
        <div className="simple-section-header">
          <div className="about-tag">
            <span className="tag-number">02</span>
            <span className="tag-line" aria-hidden="true"></span>
            <span className="tag-label">PROJECTS</span>
          </div>
          <h2 className="simple-section-title">Selected Projects</h2>
          <p className="simple-section-subtitle">
            Frontend dashboards, AI/RAG systems, automated testing engines, and computer vision applications.
          </p>
        </div>

        <div
          className={`projects-collapse-shell ${isExpanded || !hasOverflow ? 'expanded' : 'collapsed'}`}
          style={shellStyle}
        >
          <div className="simple-projects-grid" id="projects-grid" ref={gridRef}>
            {resumeData.projects.map((project, idx) => {
              const isVeiled = !isExpanded && idx >= initialVisibleCount;
              return (
                <article
                  key={project.id}
                  className={`simple-card simple-project-card ${isVeiled ? 'project-veiled' : ''}`}
                  aria-hidden={isVeiled || undefined}
                >
                  <div className="simple-project-thumb">
                    <img
                      src={`${import.meta.env.BASE_URL}${project.image.replace(/^\//, '')}`}
                      alt={`${project.title} — ${project.subtitle}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="simple-project-tag-overlay">{project.tag}</span>
                  </div>

                  <div className="simple-project-content">
                    <div className="simple-project-head">
                      <h3 className="simple-card-title">{project.title}</h3>
                      <p className="simple-card-subtitle">{project.subtitle}</p>
                    </div>

                    <p className="simple-project-desc">{project.description}</p>

                    <div className="simple-project-bottom">
                      <div className="simple-tags-row">
                        {project.tech.map((tech) => (
                          <span key={tech} className="simple-chip">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="simple-project-links">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="simple-link-btn github-btn"
                          aria-label={`${project.title} GitHub`}
                          tabIndex={isVeiled ? -1 : undefined}
                        >
                          <GithubIcon size={15} />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {hasOverflow && !isExpanded && (
            <div className="projects-shadow-veil">
              <button
                type="button"
                className="projects-toggle-btn"
                aria-expanded={false}
                aria-controls="projects-grid"
                onClick={() => setIsExpanded(true)}
              >
                <span>View All Projects ({resumeData.projects.length})</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {hasOverflow && isExpanded && (
          <div className="projects-collapse-footer">
            <button
              type="button"
              className="projects-toggle-btn secondary"
              aria-expanded={true}
              aria-controls="projects-grid"
              onClick={() => setIsExpanded(false)}
            >
              <span>Show Fewer Projects</span>
              <ChevronUp size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
