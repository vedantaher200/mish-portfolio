import { PROJECTS_DATA } from '../data/portfolioData';
import { CircuitDiagram } from './CircuitDiagrams';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="section section-blue-grey">
      <div className="container">
        <SectionHeading
          eyebrow="Academic Projects"
          title="Circuit Studies & Engineering Explorations"
        />

        <div className="projects-grid">
          {PROJECTS_DATA.map((project, index) => (
            <article key={project.id} className="project-card card">
              <div className="project-diagram-wrap">
                <div className="project-diagram-zoom">
                  <CircuitDiagram type={project.diagramType} />
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-index">0{index + 1}</span>
                  <span className="project-subtitle">{project.subtitle}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-diagram-caption">{project.diagramLabel}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
