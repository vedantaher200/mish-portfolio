interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-eyebrow-row">
        <span className="section-eyebrow">{eyebrow}</span>
        <span className="section-rule-wrap" aria-hidden="true">
          <span className="section-node-dot" />
          <span className="section-rule" />
          <span className="section-node-ring" />
        </span>
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
}
