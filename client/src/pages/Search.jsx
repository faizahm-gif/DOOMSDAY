import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { EmptyState, ErrorState, Loading, SearchBar, SectionHeader } from '../components/ui';
import { useReveal } from '../hooks/motion';
import { searchArticles } from '../services/api';

const MIN = 2;
const SUGGESTIONS = ['asteroid', 'pandemic', 'climate', 'volcano', 'water', 'prediction'];

export default function Search() {
  const [params, setParams] = useSearchParams();
  const urlTerm = params.get('q') || '';
  const [input, setInput] = useState(urlTerm);
  const [state, setState] = useState({ status: 'idle', results: [], error: null });
  const [attempt, setAttempt] = useState(0);

  // Keep the address bar in step with what is typed (debounced), so searches can be shared.
  useEffect(() => {
    const t = setTimeout(() => {
      const term = input.trim();
      if (term !== urlTerm) setParams(term ? { q: term } : {}, { replace: true });
    }, 350);
    return () => clearTimeout(t);
  }, [input, urlTerm, setParams]);

  const term = urlTerm.trim();
  useEffect(() => {
    if (term.length < MIN) {
      setState({ status: 'idle', results: [], error: null });
      return undefined;
    }
    const controller = new AbortController();
    setState((s) => ({ ...s, status: 'loading', error: null }));
    searchArticles(term, { signal: controller.signal })
      .then((results) => setState({ status: 'done', results, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', results: [], error });
      });
    return () => controller.abort();
  }, [term, attempt]);

  const ref = useReveal([state.results]);

  return (
    <div ref={ref} className="page container">
      <SectionHeader kicker="Library" title="Search" as="h1">
        Search article titles and summaries across every topic.
      </SectionHeader>

      <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
        <SearchBar value={input} onChange={setInput} placeholder="Try “asteroid” or “first aid”…" label="Search articles" />
      </form>

      {input.trim().length > 0 && input.trim().length < MIN && (
        <p className="muted small" role="status">Type at least {MIN} characters to search.</p>
      )}

      {state.status === 'idle' && (
        <div className="suggestions">
          <p className="muted">Popular searches</p>
          <div className="chips">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" className="chip" onClick={() => setInput(s)}>{s}</button>
            ))}
          </div>
        </div>
      )}
      {state.status === 'loading' && <Loading label="Searching…" />}
      {state.status === 'error' && <ErrorState error={state.error} onRetry={() => setAttempt((n) => n + 1)} />}
      {state.status === 'done' && (
        <>
          <p className="result-count" aria-live="polite">
            {state.results.length} {state.results.length === 1 ? 'result' : 'results'} for “{term}”
          </p>
          {state.results.length ? (
            <div className="grid grid--cards">
              {state.results.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          ) : (
            <EmptyState title="No articles match">Try a shorter or different word.</EmptyState>
          )}
        </>
      )}
    </div>
  );
}
