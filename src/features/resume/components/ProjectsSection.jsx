import { useState, useEffect } from 'react';
import { resumeData } from '../data/resumeData';
import { ChevronDown, ChevronUp } from 'lucide-react';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const MOBILE_INITIAL_COUNT = 4;

const ProjectsSection = () => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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
            <span className="tag-line"></span>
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
                  alt={project.title}
                  loading="lazy"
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
                      rel="noreferrer"
                      className="simple-link-btn github-btn"
                      aria-label={`${project.title} GitHub`}
                    >
                      <GithubIcon />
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
              onClick={() => setShowAllMobile((prev) => !prev)}
            >
              <span>
                {showAllMobile
                  ? 'Show Fewer Projects'
                  : `View All Projects (${resumeData.projects.length})`}
              </span>
              {showAllMobile ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
