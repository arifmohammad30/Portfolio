import { resumeData } from '../data/resumeData';
import { GraduationCap, Award, ShieldCheck, BadgeCheck } from 'lucide-react';

const EducationSection = () => {
  const { education, achievements, certifications } = resumeData;

  return (
    <section className="simple-section simple-surface-white" id="education">
      <div className="simple-container">
        <div className="simple-section-header">
          <div className="about-tag">
            <span className="tag-number">04</span>
            <span className="tag-line"></span>
            <span className="tag-label">EDUCATION & RECOGNITION</span>
          </div>
          <h2 className="simple-section-title">Education & Certifications</h2>
          <p className="simple-section-subtitle">
            Academic background, national hackathon win, APSRTC safety project, and technical certifications.
          </p>
        </div>

        <div className="simple-edu-grid">
          {/* Left: Education + Highlights */}
          <div className="simple-edu-col">
            <article className="simple-card simple-edu-card">
              <div className="simple-card-kicker">
                <div className="simple-icon-badge">
                  <GraduationCap size={18} />
                </div>
                <span className="simple-period-pill">{education.period}</span>
              </div>
              <h3 className="simple-card-title">{education.degree}</h3>
              <p className="simple-card-subtitle">{education.institution}</p>
              <div className="simple-cgpa-badge">{education.cgpa}</div>
            </article>

            {achievements.map((item) => (
              <article key={item.id} className="simple-card simple-achievement-card">
                <div className="simple-icon-badge warm">
                  {item.icon === 'shield' ? <ShieldCheck size={18} /> : <Award size={18} />}
                </div>
                <div>
                  <h3 className="simple-card-title">{item.title}</h3>
                  <p className="simple-card-subtitle">{item.subtitle}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Right: Certifications */}
          <article className="simple-card simple-certs-card">
            <div className="simple-certs-header">
              <div className="simple-icon-badge">
                <BadgeCheck size={18} />
              </div>
              <h3 className="simple-card-title">Certifications</h3>
            </div>
            <ul className="simple-certs-list">
              {certifications.map((cert) => (
                <li key={cert.title} className="simple-cert-item">
                  <span className="cert-name">{cert.title}</span>
                  <span className="cert-issuer">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
