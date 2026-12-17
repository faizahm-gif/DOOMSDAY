import { RUNES } from '../data/site';

/** Arrow-and-rune ornament derived from the runic alphabet reference. */
export default function RuneDivider({ text = RUNES.slice(0, 9) }) {
  return (
    <div className="rune-divider" aria-hidden="true">
      <span className="rune-divider__arrows">»»»</span>
      <span className="rune-divider__line" />
      <span className="rune-divider__runes">{text}</span>
      <span className="rune-divider__line" />
      <span className="rune-divider__arrows">«««</span>
    </div>
  );
}
