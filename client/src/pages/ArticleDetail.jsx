import { Link, useParams } from 'react-router-dom';
import ArticleContent from '../components/ArticleContent';
import { EvidenceBadge } from '../components/ArticleCard';
import { BackLink, ErrorState, Loading } from '../components/ui';
import { EVIDENCE } from '../data/site';
import { useApi } from '../hooks/useApi';
import { getArticle } from '../services/api';
import NotFound from './NotFound';

const formatDate = (iso) => new Date(iso).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' });

export default function ArticleDetail() {
  const { slug } = useParams();
  const { data: article, loading, error, reload } = useApi((signal) => getArticle(slug, { signal }), [slug]);

  if (error?.status === 404 || error?.status === 400) return <NotFound what="article" />;

  return (
    <div className="page container article">
      <BackLink fallback="/" label="Back" />
      {loading && <Loading label="Loading article…" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {article && (
        <article>
          <header className="article__header">
            <p className="kicker">
              <Link to={`/${article.category_slug}`}>{article.category_name}</Link>
            </p>
            <h1 className="section-title">{article.title}</h1>
            <p className="section-lead">{article.summary}</p>
            <div className="article__meta">
              <EvidenceBadge level={article.evidence_level} />
              <span className="muted small">Last updated {formatDate(article.updated_at)}</span>
            </div>
            {EVIDENCE[article.evidence_level] && (
              <p className="article__evidence muted small">{EVIDENCE[article.evidence_level].text}</p>
            )}
          </header>

          <ArticleContent content={article.content} />

          <section className="article__sources" aria-labelledby="sources-heading">
            <h2 id="sources-heading">{article.category_slug === 'scenarios' ? 'Reliable references' : 'Sources'}</h2>
            {article.sources.length ? (
              <ul className="sources">
                {article.sources.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                    {s.publisher && <span>{s.publisher}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No external sources are listed for this article.</p>
            )}
          </section>
        </article>
      )}
    </div>
  );
}
