import { EDUCATION_DATA } from '../data/portfolioData';
import { GraduationCapIcon, MapPinIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
        />

        <article className="education-card card">
          <div className="education-header">
            <div className="education-icon-wrap" aria-hidden="true">
              <GraduationCapIcon className="education-icon" />
            </div>
            <div className="education-title-group">
              <span className="status-pill">{EDUCATION_DATA.currentYear}</span>
              <h3 className="education-degree">{EDUCATION_DATA.degree}</h3>
              <p className="education-institution">
                <MapPinIcon className="inline-icon" />
                {EDUCATION_DATA.institution}
              </p>
            </div>
          </div>

          <dl className="education-meta">
            <div className="meta-box">
              <dt className="meta-label">Current CGPA</dt>
              <dd className="meta-value">{EDUCATION_DATA.cgpa}</dd>
            </div>
            <div className="meta-box">
              <dt className="meta-label">Expected Graduation</dt>
              <dd className="meta-value">{EDUCATION_DATA.expectedGraduation}</dd>
            </div>
            <div className="meta-box">
              <dt className="meta-label">Current Year</dt>
              <dd className="meta-value">{EDUCATION_DATA.currentYear}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
