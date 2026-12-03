import { resumeData } from '../data/resumeData';
import { Mail, ArrowUpRight } from 'lucide-react';

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const ContactSection = () => {
  const { profile } = resumeData;

  return (
    <section className="simple-section simple-surface-cream simple-contact-section" id="contact">
      <div className="simple-container">
        <div className="contact-minimal-box">
          <div className="about-tag">
            <span className="tag-number">05</span>
            <span className="tag-line"></span>
            <span className="tag-label">CONTACT</span>
          </div>

          <h2 className="contact-minimal-title">
            Let’s build something meaningful.
          </h2>

          <div className="contact-minimal-actions">
            <a href={`mailto:${profile.email}`} className="contact-pill-btn primary">
              <Mail size={17} />
              <span>Email</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-pill-btn"
            >
              <LinkedinIcon />
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="contact-pill-btn"
            >
              <GithubIcon />
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <footer className="simple-footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Vijayawada, India</span>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
