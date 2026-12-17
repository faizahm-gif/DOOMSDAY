import { Link, useNavigate } from 'react-router-dom';

/** Small shared UI primitives. */

export function SectionHeader({ kicker, title, children, as: Tag = 'h2' }) {
  return (
    <div className="section-header reveal">
      {kicker && <p className="kicker">{kicker}</p>}
      <Tag className="section-title">{title}</Tag>
      {children && <p className="section-lead">{children}</p>}
    </div>
  );
}

export function Button({ to, href, variant = 'primary', children, ...rest }) {
  const cls = `btn btn--${variant}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" {...rest}>{children}</a>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}

export function Badge({ tone = 'neutral', children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

export function BackLink({ fallback, label = 'Back' }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className="back-link"
      onClick={() => (window.history.length > 1 ? navigate(-1) : navigate(fallback))}
    >
      <span aria-hidden="true">←</span> {label}
    </button>
  );
}

export function SearchBar({ value, onChange, placeholder = 'Search…', label = 'Search' }) {
  return (
    <label className="search-bar">
      <span className="sr-only">{label}</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}

export function FilterChips({ options, value, onChange, label = 'Filter' }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className={`chip ${value === o ? 'is-active' : ''}`}
          aria-pressed={value === o}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ title = 'Nothing found', children }) {
  return (
    <div className="empty-state" role="status">
      <span className="empty-state__rune" aria-hidden="true">ᛟ</span>
      <p className="empty-state__title">{title}</p>
      {children && <p>{children}</p>}
    </div>
  );
}

/** Loading / error states for API-driven content. */
export function Loading({ label = 'Loading…' }) {
  return (
    <div className="state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" /> {label}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <p className="state__title">We could not load this content</p>
      <p>{error?.message || 'Something went wrong.'}</p>
      {onRetry && (
        <button type="button" className="btn btn--ghost btn--sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
