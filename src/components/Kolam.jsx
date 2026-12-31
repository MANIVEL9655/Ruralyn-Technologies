import { useState } from 'react'
import { KOLAM_DOTS, KOLAM_LINE, KOLAM_VIEWBOX } from './kolamData.js'

// Remembers, until the page is reloaded, that the opening animation has been seen.
let hasPlayed = false

// The signature visual. Dots are people, the line is opportunity.
// Decorative, so it is hidden from screen readers.
export default function Kolam({ animate = false, className = '' }) {
  const [draw] = useState(() => animate && !hasPlayed)

  return (
    <svg
      viewBox={KOLAM_VIEWBOX}
      aria-hidden="true"
      className={`overflow-visible ${draw ? 'kolam-draw' : ''} ${className}`}
    >
      <path
        d={KOLAM_LINE}
        pathLength="1"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        className="stroke-green"
        onAnimationEnd={() => {
          hasPlayed = true
        }}
      />
      {KOLAM_DOTS.map(({ x, y, dx, dy }, i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="10"
          className="fill-terracotta"
          style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, '--delay': `${(i % 7) * 0.04}s` }}
        />
      ))}
    </svg>
  )
}
