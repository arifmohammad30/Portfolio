import { resumeData } from '../data/resumeData';
import { Code2, BrainCircuit, Terminal, Layers } from 'lucide-react';

const categoryIcons = {
  development: <Code2 size={18} />,
  'ai-ml': <BrainCircuit size={18} />,
  'languages-tools': <Terminal size={18} />,
  fundamentals: <Layers size={18} />
};

const SkillsSection = () => {
  return (
    <section className="simple-section simple-surface-cream" id="skills">
      <div className="simple-container">
        <div className="simple-section-header">
          <div className="about-tag">
            <span className="tag-number">03</span>
            <span className="tag-line"></span>
            <span className="tag-label">TECHNICAL SKILLS</span>
          </div>
          <h2 className="simple-section-title">Skills & Stack</h2>
          <p className="simple-section-subtitle">
            Technologies and core computer science foundations I build with.
          </p>
        </div>

        <div className="simple-skills-grid">
          {resumeData.skillGroups.map((group) => (
            <div key={group.id} className="simple-card simple-skill-card">
              <div className="simple-skill-head">
                <div className="simple-icon-badge">
                  {categoryIcons[group.id]}
                </div>
                <h3 className="simple-skill-category">{group.category}</h3>
              </div>
              <div className="simple-tags-row">
                {group.items.map((item) => (
                  <span key={item} className="simple-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
