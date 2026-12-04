import { ABOUT_DATA, PROFILE_DATA } from '../data/portfolioData';
import { DocumentIcon, DownloadIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="section section-blue-grey">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Academic Profile & Engineering Focus"
        />

        <div className="about-layout">
          <div className="about-copy card">
            {ABOUT_DATA.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body-text">
                {paragraph}
              </p>
            ))}

            <div className="resume-strip" aria-label="Resume actions">
              <div className="resume-strip-info">
                <span className="resume-strip-label">Curriculum Vitae</span>
                <span className="resume-strip-file">Minakshi Mahesh Chavan — Resume (PDF)</span>
              </div>
              <div className="resume-strip-actions">
                <a
                  href={PROFILE_DATA.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  aria-label="View Resume PDF in a new tab"
                >
                  <DocumentIcon className="btn-icon" />
                  View Resume
                </a>
                <a
                  href={PROFILE_DATA.resumePath}
                  download={PROFILE_DATA.resumeDownloadName}
                  className="btn btn-primary btn-sm"
                  aria-label="Download Resume PDF"
                >
                  <DownloadIcon className="btn-icon" />
                  Download Resume
                </a>
              </div>
            </div>
          </div>

          <dl className="about-highlights">
            {ABOUT_DATA.highlights.map((item) => (
              <div key={item.label} className="highlight-card card">
                <dt className="highlight-label">{item.label}</dt>
                <dd className="highlight-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
