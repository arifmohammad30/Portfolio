import { useState } from 'react';
import { resumeData } from '../data/resumeData';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { GithubIcon } from '../../../global/components/SocialIcons';
import { useMediaQuery } from '../../../global/hooks/useMediaQuery';

const MOBILE_INITIAL_COUNT = 4;

const ProjectsSection = () => {
  const isMobile = useMediaQuery('(max-width: 768px)', false);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const visibleProjects =
    isMobile && !showAllMobile
      ? resumeData.projects.slice(0, MOBILE_INITIAL_COUNT)
      : resumeData.projects;

  return (
    <section className="simple-section simple-surface-white" id="projects">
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

        <div className="simple-projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="simple-card simple-project-card">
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
                    >
                      <GithubIcon size={15} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {isMobile && resumeData.projects.length > MOBILE_INITIAL_COUNT && (
          <div className="mobile-projects-toggle">
            <button
              type="button"
              className="mobile-show-all-btn"
              aria-expanded={showAllMobile}
              onClick={() => setShowAllMobile((prev) => !prev)}
            >
              <span>
                {showAllMobile
                  ? 'Show Fewer Projects'
                  : `View All Projects (${resumeData.projects.length})`}
              </span>
              {showAllMobile ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
