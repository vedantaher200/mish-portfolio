import { PROFILE_DATA } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-name">{PROFILE_DATA.name}</p>
        <p className="footer-meta">
          {PROFILE_DATA.role} · {PROFILE_DATA.location}
        </p>
      </div>
    </footer>
  );
}
