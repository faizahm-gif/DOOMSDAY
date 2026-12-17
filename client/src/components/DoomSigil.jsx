import { useId } from 'react';
import { RUNES } from '../data/site';

/**
 * Circular runic seal (inspired by the runic alphabet reference) with a stylised mask at its centre.
 * Pure SVG so it scales cleanly.
 */
export default function DoomSigil({ size = 120, spinning = false, className = '' }) {
  const runes = RUNES.split('');
  const uid = useId().replace(/:/g, '');
  const core = `sigil-core-${uid}`;
  const metal = `sigil-metal-${uid}`;
  return (
    <svg
      className={`doom-sigil ${spinning ? 'is-spinning' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={core} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#19A875" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#071F18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1F3F2" />
          <stop offset="45%" stopColor="#BFC5C7" />
          <stop offset="100%" stopColor="#454D50" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill={`url(#${core})`} />
      <g className="doom-sigil__ring">
        <circle cx="100" cy="100" r="92" fill="none" stroke="#19A875" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#19A875" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 6" />
        {runes.map((r, i) => {
          const a = (i / runes.length) * Math.PI * 2;
          const x = 100 + Math.cos(a) * 81;
          const y = 100 + Math.sin(a) * 81;
          return (
            <text
              key={r}
              x={x}
              y={y}
              fill="#19A875"
              fontSize="12"
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="'Noto Sans Runic', serif"
              transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`}
            >
              {r}
            </text>
          );
        })}
      </g>
      {/* Mask */}
      <path
        d="M72 58 Q100 48 128 58 L130 104 Q128 132 100 146 Q72 132 70 104 Z"
        fill="#111715"
        stroke={`url(#${metal})`}
        strokeWidth="3"
      />
      <path d="M80 86 L95 86 M105 86 L120 86" stroke="#19A875" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 70 L100 116" stroke="#454D50" strokeWidth="2" />
      <path d="M86 122 L114 122 M88 128 L112 128" stroke={`url(#${metal})`} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
