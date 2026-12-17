import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SectionHeader } from '../components/ui';
import { PROJECT_DISCLAIMER, REFERENCE_ORGANIZATIONS, THEME_NOTE } from '../data/site';
import { useReveal } from '../hooks/motion';

export default function About() {
  const ref = useReveal();
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <div ref={ref} className="page container about">
      <SectionHeader kicker="About" title="About DOOMSDAY" as="h1">
        A beginner-friendly, non-sensational guide to end-of-the-world ideas and real global risks.
      </SectionHeader>

      <section className="about__block reveal">
        <h2>Purpose</h2>
        <p>
          DOOMSDAY explains what the term means, explores the major scenarios researchers discuss, separates
          scientific evidence from myth and speculation, and offers calm, practical preparedness information. The
          tone is educational and neutral.
        </p>
      </section>

      <section className="about__block reveal">
        <h2>What you can explore</h2>
        <ul className="bullet-list">
          <li><Link to="/what-is-doomsday">What Is Doomsday?</Link> — meaning, origin and cultural use.</li>
          <li><Link to="/scenarios">Scenarios</Link> — asteroids, nuclear conflict, pandemics, climate, volcanoes, solar storms and AI.</li>
          <li><Link to="/history">History</Link> — notable predictions, what happened, and what did not.</li>
          <li><Link to="/science">Science</Link> — how risks are studied, and how to read probability and uncertainty.</li>
          <li><Link to="/preparedness">Preparedness</Link> — emergency kit, water and food, first aid and communication.</li>
        </ul>
      </section>

      <section className="about__block reveal">
        <h2>How we handle evidence</h2>
        <p>
          Topics are labelled <em>well supported</em>, <em>uncertain / debated</em> or <em>speculative</em>. Facts are
          written as original summaries with links to credible sources such as scientific agencies, universities and
          international organizations. No date for the end of the world is known or implied, and fiction is never
          presented as fact.
        </p>
      </section>

      <section id="sources" className="about__block reveal">
        <h2>Sources &amp; references</h2>
        <ul className="sources">
          {REFERENCE_ORGANIZATIONS.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">{s.publisher}: {s.name}</a>
              <span>{s.topic}</span>
            </li>
          ))}
        </ul>
        <p className="muted small">Each article also lists its own sources at the bottom of the page.</p>
      </section>

      <section className="about__block about__disclaimer reveal">
        <h2>Disclaimer</h2>
        <p>{PROJECT_DISCLAIMER}</p>
        <p>{THEME_NOTE}</p>
      </section>
    </div>
  );
}
