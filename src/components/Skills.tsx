import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { CheckCircleIcon, CircuitIcon, CodeTerminalIcon, SineWaveIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

function renderCategoryIcon(icon: SkillCategory['icon']) {
  switch (icon) {
    case 'code':
      return <CodeTerminalIcon className="skill-cat-icon" />;
    case 'circuit':
      return <CircuitIcon className="skill-cat-icon" />;
    case 'phase':
      return <SineWaveIcon className="skill-cat-icon" />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Foundational Engineering Competencies"
        />

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((group) => (
            <article key={group.id} className="skill-card card">
              <div className="skill-card-header">
                <div className="skill-icon-box" aria-hidden="true">
                  {renderCategoryIcon(group.icon)}
                </div>
                <h3 className="skill-category-title">{group.category}</h3>
              </div>

              <ul className="skill-list">
                {group.items.map((skill) => (
                  <li key={skill} className="skill-item">
                    <CheckCircleIcon className="skill-check-icon" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
