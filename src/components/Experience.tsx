import { EXPERIENCE_DATA, type FocusArea } from '../data/portfolioData';
import {
  CompassIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  MessageCircleIcon,
  UsersIcon,
} from './Icons';
import { SectionHeading } from './SectionHeading';

function renderFocusIcon(icon: FocusArea['icon']) {
  switch (icon) {
    case 'users':
      return <UsersIcon className="focus-icon" />;
    case 'message':
      return <MessageCircleIcon className="focus-icon" />;
    case 'spark':
      return <CompassIcon className="focus-icon" />;
  }
}

export function Experience() {
  return (
    <section id="experience" className="section section-blue-grey-tinted">
      <div className="container">
        <SectionHeading
          eyebrow="People, Teams & Professional Journey"
          title={EXPERIENCE_DATA.sectionTitle}
          subtitle="Balancing undergraduate Electrical Engineering studies with a people-centered HR association at AVRMitra."
        />

        {/* Visually Distinctive HR Feature Card */}
        <div className="ambient-wrap hr-ambient">
          <article className="hr-feature-card card">
            <div className="hr-card-header">
              <div className="hr-identity-group">
                <div className="hr-icon-wrap" aria-hidden="true">
                  <UsersIcon className="hr-icon" />
                </div>

                <div className="hr-title-stack">
                  <div className="hr-pills-row">
                    <span className="role-pill">{EXPERIENCE_DATA.designation}</span>
                    <span className="hr-domain-pill">{EXPERIENCE_DATA.mainIdentity}</span>
                  </div>

                  <h3 className="hr-company-heading">
                    <a
                      href={EXPERIENCE_DATA.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="company-link"
                      aria-label="Visit AVRMitra official website in a new tab"
                    >
                      <span>{EXPERIENCE_DATA.company}</span>
                      <ExternalLinkIcon className="company-link-icon" />
                    </a>
                  </h3>
                </div>
              </div>

              <a
                href={EXPERIENCE_DATA.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm company-cta"
                aria-label="Open avrmitra.com in a new tab"
              >
                <ExternalLinkIcon className="btn-icon" />
                Visit avrmitra.com
              </a>
            </div>

            <div className="hr-descriptions">
              <p className="body-text hr-lead-text">{EXPERIENCE_DATA.hrIntro}</p>
              <p className="body-text hr-support-text">{EXPERIENCE_DATA.hrSupporting}</p>
            </div>

            <div className="hr-focus-section">
              <h4 className="hr-sublabel">Role Focus Areas</h4>
              <ul className="hr-focus-grid">
                {EXPERIENCE_DATA.focusAreas.map((area) => (
                  <li key={area.title} className="hr-focus-item">
                    <span className="hr-focus-icon-box" aria-hidden="true">
                      {renderFocusIcon(area.icon)}
                    </span>
                    <span className="hr-focus-title">{area.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hr-profile-strip">
              <div className="hr-profile-meta">
                <span className="hr-profile-company">
                  Company: {EXPERIENCE_DATA.company}
                </span>
                <p className="hr-profile-role">
                  Role: {EXPERIENCE_DATA.hrProfileTitle}
                </p>
              </div>

              <a
                href={EXPERIENCE_DATA.hrProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm hr-profile-cta"
                aria-label="View Official HR Profile at AVRMitra in a new tab"
              >
                <ExternalLinkIcon className="btn-icon" />
                {EXPERIENCE_DATA.hrProfileLabel}
              </a>
            </div>
          </article>
        </div>

        {/* Company Story — AVRMitra Feature */}
        <article className="company-story-card card">
          <div className="company-story-top">
            <div>
              <span className="story-eyebrow">{EXPERIENCE_DATA.companyFeatureTitle}</span>
              <h3 className="story-heading">
                <a
                  href={EXPERIENCE_DATA.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="company-link"
                >
                  <span>{EXPERIENCE_DATA.company}</span>
                  <ExternalLinkIcon className="company-link-icon" />
                </a>
              </h3>
            </div>
            <p className="body-text story-copy">{EXPERIENCE_DATA.companyStory}</p>
          </div>

          <div className="company-products-wrap">
            <span className="hr-sublabel">Publicly Presented Products</span>
            <ul className="product-pills" aria-label="AVRMitra digital platforms">
              {EXPERIENCE_DATA.products.map((product) => (
                <li key={product} className="product-pill">
                  {product}
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Two Parallel Tracks — Storytelling Journey */}
        <div className="journey-grid">
          <article className="journey-card card journey-academic">
            <div className="journey-card-head">
              <span className="journey-icon-badge journey-icon-blue" aria-hidden="true">
                <GraduationCapIcon className="journey-head-icon" />
              </span>
              <div>
                <span className="journey-track-tag">Track 01</span>
                <h3 className="journey-track-title">Academic Journey</h3>
              </div>
            </div>

            <ol className="journey-timeline">
              {EXPERIENCE_DATA.academicJourney.map((step, idx) => (
                <li key={step} className="journey-step">
                  <span className="journey-node journey-node-blue" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span className="journey-step-label">{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="journey-card card journey-professional">
            <div className="journey-card-head">
              <span className="journey-icon-badge journey-icon-amber" aria-hidden="true">
                <UsersIcon className="journey-head-icon" />
              </span>
              <div>
                <span className="journey-track-tag journey-tag-amber">Track 02</span>
                <h3 className="journey-track-title">Professional Journey</h3>
              </div>
            </div>

            <ol className="journey-timeline">
              {EXPERIENCE_DATA.professionalJourney.map((step, idx) => (
                <li key={step} className="journey-step">
                  <span className="journey-node journey-node-amber" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span className="journey-step-label">{step}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
