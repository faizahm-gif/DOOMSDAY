import { useMemo, useState } from 'react';
import ArticleCard from '../components/ArticleCard';
import { EmptyState, ErrorState, FilterChips, Loading, SectionHeader } from '../components/ui';
import { EVIDENCE, SECTIONS } from '../data/site';
import { useApi } from '../hooks/useApi';
import { useReveal } from '../hooks/motion';
import { getArticles } from '../services/api';

const ALL = 'All';
const LABEL_TO_LEVEL = Object.fromEntries(Object.entries(EVIDENCE).map(([k, v]) => [v.label, k]));

/** One page per category: lists its articles, with an evidence filter on the scenarios page. */
export default function Section({ slug }) {
  const copy = SECTIONS[slug];
  const [filter, setFilter] = useState(ALL);
  const { data, loading, error, reload } = useApi((signal) => getArticles(slug, { signal }), [slug]);

  const levels = useMemo(() => {
    if (slug !== 'scenarios' || !data) return [];
    return [...new Set(data.map((a) => a.evidence_level).filter(Boolean))].map((l) => EVIDENCE[l].label);
  }, [slug, data]);

  const list = useMemo(
    () => (data || []).filter((a) => filter === ALL || a.evidence_level === LABEL_TO_LEVEL[filter]),
    [data, filter],
  );
  const ref = useReveal([list]);

  return (
    <div ref={ref} className="page container">
      <SectionHeader kicker={copy.kicker} title={copy.title} as="h1">{copy.lead}</SectionHeader>

      {levels.length > 1 && (
        <div className="toolbar">
          <FilterChips options={[ALL, ...levels]} value={filter} onChange={setFilter} label="Filter by level of evidence" />
        </div>
      )}

      {loading && <Loading label="Loading articles…" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {data && (
        <>
          <p className="result-count" aria-live="polite">
            {list.length} {list.length === 1 ? 'article' : 'articles'}
          </p>
          {list.length ? (
            <div className="grid grid--cards">
              {list.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          ) : (
            <EmptyState title="No articles here yet">Try a different filter.</EmptyState>
          )}
        </>
      )}
    </div>
  );
}
