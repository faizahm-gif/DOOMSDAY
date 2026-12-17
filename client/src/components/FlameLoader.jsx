import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import MysticFlames from './MysticFlames';
import DoomSigil from './DoomSigil';
import { prefersReducedMotion } from '../hooks/motion';

/** Full-screen intro shown while the site loads: mystic flames rise around Doom's sigil. */
export function IntroLoader() {
  const [phase, setPhase] = useState('in'); // in -> out -> done

  useEffect(() => {
    const minTime = prefersReducedMotion() ? 500 : 2100;
    const start = performance.now();
    let t1;
    let t2;
    const finish = () => {
      const wait = Math.max(0, minTime - (performance.now() - start));
      t1 = setTimeout(() => {
        setPhase('out');
        t2 = setTimeout(() => setPhase('done'), 800);
      }, wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('load', finish);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === 'done' ? '' : 'hidden';
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className={`intro-loader ${phase === 'out' ? 'is-leaving' : ''}`} role="status" aria-live="polite">
      <MysticFlames intensity={1.6} rise={1.5} className="intro-loader__flames" />
      <div className="intro-loader__core">
        <DoomSigil size={150} spinning />
        <p className="intro-loader__title">DOOMSDAY</p>
        <p className="intro-loader__sub">Opening the archive</p>
        <div className="intro-loader__bar"><span /></div>
      </div>
    </div>
  );
}

/** A brief sweep of green flame whenever the route (tab) changes. */
export function RouteFlames() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(null);
  const firstRef = useRef(true);

  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return undefined;
    }
    if (prefersReducedMotion()) return undefined;
    setActive(pathname + Date.now());
    const t = setTimeout(() => setActive(null), 1000);
    return () => clearTimeout(t);
  }, [pathname]);

  if (!active) return null;
  return (
    <div key={active} className="route-flames" aria-hidden="true">
      <MysticFlames intensity={1.3} rise={1.3} />
    </div>
  );
}
