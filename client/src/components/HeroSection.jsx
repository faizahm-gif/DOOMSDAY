import heroImage from '../assets/main.jpg';
import { MF_DOOM_QUOTE } from '../data/site';
import MysticFlames from './MysticFlames';
import ParticleBackground from './ParticleBackground';
import RuneDivider from './RuneDivider';
import { Button } from './ui';

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" style={{ backgroundImage: `url(${heroImage})` }} role="img" aria-label="A dark hall of green stained glass with a figure seated on a throne" />
      <div className="hero__overlay" />
      <ParticleBackground density={0.9} />
      <MysticFlames intensity={0.55} rise={0.9} className="hero__flames" />

      <div className="hero__content container">
        <p className="kicker hero__kicker">Knowledge Hub · Evidence over alarm</p>
        <h1 id="hero-title" className="hero__title" data-text="DOOMSDAY">
          DOOMSDAY
        </h1>
        <p className="hero__lead">What could end the world, what could not, and how to stay calm and prepared.</p>
        <p className="hero__text">
          Explore the scenarios scientists actually study, the end-of-the-world predictions that did not happen, and
          practical emergency guidance. Every topic is labelled by how well the evidence supports it, and no date
          for any catastrophe is known.
        </p>
        <div className="hero__actions">
          <Button to="/scenarios">Explore Scenarios</Button>
          <Button to="/search" variant="graph">Search the Library</Button>
        </div>
      </div>

      <figure className="hero__quote">
        <blockquote>“{MF_DOOM_QUOTE.text}”</blockquote>
        <figcaption>
          — <strong>MF DOOM</strong>,{' '}
          <a href={MF_DOOM_QUOTE.url} target="_blank" rel="noreferrer">
            interview with David Ma
          </a>
        </figcaption>
      </figure>

      <div className="hero__bottom">
        <RuneDivider />
        <a href="#overview" className="hero__scroll" aria-label="Scroll to overview">
          <span />
        </a>
      </div>
    </section>
  );
}
