import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import DoomSigil from '../components/DoomSigil';
import HeroSection from '../components/HeroSection';
import { Button, ErrorState, Loading, SectionHeader } from '../components/ui';
import { EVIDENCE, SECTIONS } from '../data/site';
import { useApi } from '../hooks/useApi';
import { useReveal } from '../hooks/motion';
import { getArticles, getCategories } from '../services/api';

const LEVELS = ['well-supported', 'uncertain', 'speculative'];
const LEVEL_CLASS = { 'well-supported': 'confirmed', uncertain: 'comic', speculative: 'speculation' };

export default function Home() {
  const categories = useApi((signal) => getCategories({ signal }));
  const scenarios = useApi((signal) => getArticles('scenarios', { signal }));
  const ref = useReveal([categories.data, scenarios.data]);

  return (
    <div ref={ref}>
      <HeroSection />

      <section id="overview" className="section container split split--text">
        <div className="split__text reveal">
          <p className="kicker">Overview</p>
          <h2 className="section-title">What does “doomsday” mean?</h2>
          <p>
            The word began as an Old English phrase for a day of religious judgment. Today it is used for anything
            from a literal end of the world to a severe global catastrophe, and those are very different things.
          </p>
          <p>
            This site separates documented risks from uncertain ones and from fiction, so you can see what the
            evidence says, and what you can sensibly do about it.
          </p>
          <Button to="/articles/meaning-and-origin-of-doomsday" variant="ghost">Read the origin of the word</Button>
        </div>
        <ul className="evidence-key reveal" aria-label="How topics are labelled">
          {LEVELS.map((l) => (
            <li key={l} className={`evidence__item evidence__item--${LEVEL_CLASS[l]}`}>
              <h3>{EVIDENCE[l].label}</h3>
              <p>{EVIDENCE[l].text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section container">
        <SectionHeader kicker="Featured Topics" title="Scenarios scientists discuss">
          Each entry covers the overview, how it could happen, what science says, effects, mitigation and references.
        </SectionHeader>
        {scenarios.loading && <Loading label="Loading scenarios…" />}
        {scenarios.error && <ErrorState error={scenarios.error} onRetry={scenarios.reload} />}
        {scenarios.data && (
          <div className="grid grid--cards">
            {scenarios.data.slice(0, 6).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        )}
        <p className="section-more">
          <Link to="/scenarios">See all scenarios →</Link>
        </p>
      </section>

      <section className="section container">
        <SectionHeader kicker="The Library" title="Explore by topic" />
        {categories.loading && <Loading label="Loading topics…" />}
        {categories.error && <ErrorState error={categories.error} onRetry={categories.reload} />}
        {categories.data && (
          <div className="explore-grid">
            {categories.data.map((c) => (
              <Link key={c.slug} to={`/${c.slug}`} className="card explore-card reveal">
                <span className="explore-card__count">
                  {c.article_count} {c.article_count === 1 ? 'article' : 'articles'}
                </span>
                <h3 className="card__title">{SECTIONS[c.slug]?.title || c.name}</h3>
                <p className="card__text">{c.description}</p>
                <span className="explore-card__go" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="section container center">
        <DoomSigil size={90} />
        <p className="closing-line reveal">Know the risks. Keep perspective.</p>
        <p className="muted small">
          Preparedness is about everyday emergencies. <Link to="/preparedness">Start with the basics</Link>.
        </p>
      </section>
    </div>
  );
}
