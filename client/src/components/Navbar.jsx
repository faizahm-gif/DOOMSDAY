import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS, SEARCH_LINK } from '../data/site';
import DoomSigil from './DoomSigil';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <nav className="navbar__inner" aria-label="Primary">
        <Link to="/" className="navbar__brand" aria-label="DOOMSDAY home">
          <DoomSigil size={34} />
          <span>DOOMSDAY</span>
        </Link>

        <button
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id="nav-menu" className="navbar__links">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className="navbar__link">
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to={SEARCH_LINK.to} className="navbar__link navbar__link--graph">
              <span className="navbar__graph-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="m20 20-4.2-4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              {SEARCH_LINK.label}
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
