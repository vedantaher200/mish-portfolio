import { PROFILE_DATA } from '../data/portfolioData';
import { DocumentIcon, MailIcon, MapPinIcon } from './Icons';

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content fade-in-up">
          <div className="hero-badge-row">
            <span className="hero-badge">{PROFILE_DATA.yearLabel}</span>
            <span className="hero-badge hero-badge-hr">{PROFILE_DATA.hrBadgeLabel}</span>
          </div>

          <h1 className="hero-title">{PROFILE_DATA.name}</h1>
          <p className="hero-role">{PROFILE_DATA.role}</p>

          <p className="hero-location-line">
            <MapPinIcon className="inline-icon" />
            <span>{PROFILE_DATA.location}</span>
          </p>

          <p className="hero-intro">{PROFILE_DATA.heroIntroduction}</p>

          <div className="hero-actions">
            <a
              href={PROFILE_DATA.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              aria-label="View Minakshi Mahesh Chavan Resume PDF in a new tab"
            >
              <DocumentIcon className="btn-icon" />
              View Resume
            </a>

            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="btn btn-secondary"
              aria-label={`Contact Minakshi via email at ${PROFILE_DATA.email}`}
            >
              <MailIcon className="btn-icon" />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual fade-in-up fade-delay">
          <div className="portrait-frame">
            <div className="portrait-ambient-glow" aria-hidden="true" />
            <div className="portrait-accent" aria-hidden="true" />
            <img
              src={PROFILE_DATA.photoPath}
              alt={PROFILE_DATA.photoAlt}
              className="portrait-image"
              width={420}
              height={460}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
