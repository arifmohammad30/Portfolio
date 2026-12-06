import { resumeData } from '../data/resumeData';
import { Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../../../global/components/SocialIcons';

const ContactSection = () => {
  const { profile } = resumeData;

  return (
    <section className="simple-section simple-surface-cream simple-contact-section" id="contact">
      <div className="simple-container">
        <div className="contact-minimal-box">
          <div className="about-tag">
            <span className="tag-number">07</span>
            <span className="tag-line" aria-hidden="true"></span>
            <span className="tag-label">CONTACT</span>
          </div>

          <h2 className="contact-minimal-title">
            Let’s build something meaningful.
          </h2>

          <div className="contact-minimal-actions">
            <a href={`mailto:${profile.email}`} className="contact-pill-btn primary">
              <Mail size={17} aria-hidden="true" />
              <span>Email</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill-btn"
            >
              <LinkedinIcon size={17} />
              <span>LinkedIn</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill-btn"
            >
              <GithubIcon size={17} />
              <span>GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill-btn"
            >
              <InstagramIcon size={17} />
              <span>Instagram</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <footer className="simple-footer-bottom">
          <span>© {new Date().getFullYear()} Mohammad Arif</span>
          <span>India</span>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
