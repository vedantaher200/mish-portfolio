import { PROFILE_DATA } from '../data/portfolioData';
import { MailIcon, MapPinIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  return (
    <section id="contact" className="section section-blue-grey">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Open to electrical engineering internships, project learning, and future placement opportunities."
        />

        <div className="contact-card card">
          <div className="contact-identity">
            <h3 className="contact-name">{PROFILE_DATA.name}</h3>
            <p className="contact-role">{PROFILE_DATA.role}</p>
          </div>

          <div className="contact-items">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="contact-item contact-email-link"
              aria-label={`Send email to ${PROFILE_DATA.email}`}
            >
              <span className="contact-icon-box" aria-hidden="true">
                <MailIcon className="contact-icon" />
              </span>
              <span className="contact-item-text">
                <span className="meta-label">Email</span>
                <span className="contact-value">{PROFILE_DATA.email}</span>
              </span>
            </a>

            <div className="contact-item">
              <span className="contact-icon-box" aria-hidden="true">
                <MapPinIcon className="contact-icon" />
              </span>
              <span className="contact-item-text">
                <span className="meta-label">Location</span>
                <span className="contact-value">{PROFILE_DATA.location}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
