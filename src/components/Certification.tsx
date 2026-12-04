import { useEffect, useState } from 'react';
import { CERTIFICATIONS_DATA, type CertificateItem } from '../data/portfolioData';
import {
  AwardIcon,
  CloseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ResetZoomIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from './Icons';
import { SectionHeading } from './SectionHeading';

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export function Certification() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [zoom, setZoom] = useState(1);

  const openModal = (cert: CertificateItem) => {
    setZoom(1);
    setActiveCert(cert);
  };

  const closeModal = () => {
    setActiveCert(null);
    setZoom(1);
  };

  useEffect(() => {
    if (!activeCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert]);

  return (
    <section id="certification" className="section section-ivory-tinted">
      <div className="container">
        <SectionHeading
          eyebrow="Certifications"
          title="Training & Learning Certificates"
          subtitle="Technical courses and learning records. Click any certificate to open a larger zoomable preview."
        />

        <div className="cert-dashboard-grid">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div key={cert.id} className="ambient-wrap cert-card-ambient">
              <article className="cert-compact-card card">
                <div className="cert-compact-head">
                  <div className="cert-compact-icon" aria-hidden="true">
                    <AwardIcon className="cert-icon-sm" />
                  </div>
                  <div className="cert-compact-meta">
                    <span className="cert-provider-badge">{cert.issuer}</span>
                    <h3 className="cert-compact-title">{cert.name}</h3>
                  </div>
                </div>

                <button
                  type="button"
                  className="cert-thumb-trigger"
                  onClick={() => openModal(cert)}
                  aria-label={`Open larger zoomable preview of ${cert.name} certificate`}
                >
                  <div className="cert-thumb-stage">
                    <img
                      src={cert.previewImagePath}
                      alt={cert.previewImageAlt}
                      className="cert-thumb-image"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="cert-zoom-hint">
                    <ZoomInIcon className="cert-hint-icon" />
                    <span>Click to zoom</span>
                  </span>
                </button>

                <dl className="cert-compact-facts">
                  <div className="cert-fact-row">
                    <dt className="cert-fact-label">Recipient</dt>
                    <dd className="cert-fact-value">{cert.recipient}</dd>
                  </div>
                  <div className="cert-fact-row">
                    <dt className="cert-fact-label">{cert.dateLabel}</dt>
                    <dd className="cert-fact-value">{cert.completionDate}</dd>
                  </div>
                  {cert.detailLabel && cert.detailValue ? (
                    <div className="cert-fact-row">
                      <dt className="cert-fact-label">{cert.detailLabel}</dt>
                      <dd className="cert-fact-value">{cert.detailValue}</dd>
                    </div>
                  ) : null}
                </dl>

                <div className="cert-compact-actions">
                  <a
                    href={cert.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                    aria-label={`View ${cert.name} certificate in a new tab`}
                  >
                    <ExternalLinkIcon className="btn-icon" />
                    View Certificate
                  </a>

                  <a
                    href={cert.filePath}
                    download={cert.downloadName}
                    className="btn btn-outline btn-sm"
                    aria-label={`Download ${cert.name} certificate`}
                  >
                    <DownloadIcon className="btn-icon" />
                    Download Certificate
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {activeCert ? (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={closeModal}
        >
          <div className="cert-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-bar">
              <div className="cert-modal-heading">
                <h3 id="cert-modal-title" className="cert-modal-title">
                  {activeCert.name}
                </h3>
                <p className="cert-modal-subtitle">
                  {activeCert.issuer} · {activeCert.completionDate}
                </p>
              </div>

              <div className="cert-modal-controls">
                <button
                  type="button"
                  className="modal-ctrl-btn"
                  onClick={() => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out certificate"
                  title="Zoom Out (-)"
                >
                  <ZoomOutIcon className="modal-ctrl-icon" />
                </button>

                <span className="modal-zoom-readout" aria-live="polite">
                  {Math.round(zoom * 100)}%
                </span>

                <button
                  type="button"
                  className="modal-ctrl-btn"
                  onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in certificate"
                  title="Zoom In (+)"
                >
                  <ZoomInIcon className="modal-ctrl-icon" />
                </button>

                <button
                  type="button"
                  className="modal-ctrl-btn modal-ctrl-text"
                  onClick={() => setZoom(1)}
                  disabled={zoom === 1}
                  aria-label="Reset certificate zoom"
                  title="Reset Zoom"
                >
                  <ResetZoomIcon className="modal-ctrl-icon" />
                  <span className="modal-reset-label">Reset</span>
                </button>

                <button
                  type="button"
                  className="modal-ctrl-btn modal-close-btn"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  title="Close"
                >
                  <CloseIcon className="modal-ctrl-icon" />
                </button>
              </div>
            </div>

            <div className="cert-modal-viewport">
              <div className="cert-modal-canvas" style={{ width: `${Math.round(zoom * 100)}%` }}>
                <img
                  src={activeCert.previewImagePath}
                  alt={activeCert.previewImageAlt}
                  className="cert-modal-image"
                />
              </div>
            </div>

            <div className="cert-modal-footer">
              <a
                href={activeCert.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLinkIcon className="btn-icon" />
                {activeCert.isPdf ? 'View Certificate PDF' : 'Open Full Image'}
              </a>
              <a
                href={activeCert.filePath}
                download={activeCert.downloadName}
                className="btn btn-outline btn-sm"
              >
                <DownloadIcon className="btn-icon" />
                Download Certificate
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
