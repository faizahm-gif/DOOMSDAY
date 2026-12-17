import { Link } from 'react-router-dom';
import { NAV_LINKS, PROJECT_DISCLAIMER, REFERENCE_ORGANIZATIONS, SEARCH_LINK, THEME_NOTE } from '../data/site';
import DoomSigil from './DoomSigil';
import RuneDivider from './RuneDivider';

export default function Footer() {
  return (
    <footer className="footer">
      <RuneDivider />
      <div className="footer__grid container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <DoomSigil size={42} />
            <span>DOOMSDAY</span>
          </Link>
          <p>A calm, evidence-based guide to global risks, past predictions and everyday preparedness.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer__heading">Explore</h2>
          <ul>
            {[...NAV_LINKS.slice(1), SEARCH_LINK].map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__heading">Sources &amp; References</h2>
          <ul>
            {REFERENCE_ORGANIZATIONS.slice(0, 4).map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.publisher}: {s.name}
                </a>
              </li>
            ))}
            <li>
              <Link to="/about#sources">All sources →</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__legal container">
        <p>{PROJECT_DISCLAIMER}</p>
        <p>{THEME_NOTE}</p>
        <p>© {new Date().getFullYear()} DOOMSDAY · Educational project</p>
      </div>
    </footer>
  );
}
