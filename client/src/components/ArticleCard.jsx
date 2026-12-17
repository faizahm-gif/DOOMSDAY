import { Link } from 'react-router-dom';
import { EVIDENCE } from '../data/site';
import { Badge } from './ui';

export function EvidenceBadge({ level }) {
  const e = EVIDENCE[level];
  return e ? <Badge tone={e.tone}>{e.label}</Badge> : null;
}

export default function ArticleCard({ article }) {
  return (
    <article className="card article-card reveal">
      <div className="card__body">
        <p className="card__eyebrow">{article.category_name}</p>
        <h3 className="card__title">
          <Link to={`/articles/${article.slug}`} className="article-card__link">
            {article.title}
          </Link>
        </h3>
        <p className="card__text">{article.summary}</p>
        <div className="card__tags">
          <EvidenceBadge level={article.evidence_level} />
        </div>
        <Link to={`/articles/${article.slug}`} className="btn btn--ghost btn--sm" aria-label={`Read article: ${article.title}`}>
          Read article
        </Link>
      </div>
    </article>
  );
}
