import { useEffect, useState } from 'react'
import { KOLAM_DOTS, KOLAM_LINE, KOLAM_VIEWBOX } from './kolamData.js'

// Remembers, until the page is reloaded, that the opening animation has been seen.
let hasPlayed = false

const PETALS = [45, 135, 225, 315]

// The signature visual. Dots are people, the line is opportunity.
// Decorative, so it is hidden from screen readers.
//   animate: play the opening animation once
//   bloom:   add a flower around every dot
//   viewBox: show only a fragment
export default function Kolam({
  animate = false,
  bloom = false,
  viewBox = KOLAM_VIEWBOX,
  line = 'stroke-green',
  dot = 'fill-terracotta',
  className = '',
}) {
  const [draw] = useState(() => animate && !hasPlayed)
  useEffect(() => {
    if (!animate) return
    return () => {
      hasPlayed = true
    }
  }, [animate])

  return (
    <svg viewBox={viewBox} aria-hidden="true" className={`${draw ? 'kolam-draw' : ''} ${className}`}>
      {bloom &&
        KOLAM_DOTS.map(({ x, y }, i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="kolam-flower fill-leaf" style={{ '--order': Math.round(Math.hypot(x, y) / 25) }}>
              {PETALS.map((angle) => (
                <path key={angle} d="M0 0C10 -12 12 -24 0 -34C-12 -24 -10 -12 0 0Z" transform={`rotate(${angle - 45})`} />
              ))}
            </g>
          </g>
        ))}
      <path
        d={KOLAM_LINE}
        pathLength="1"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        className={`kolam-line ${line}`}
      />
      {KOLAM_DOTS.map(({ x, y, dx, dy }, i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="10"
          className={dot}
          style={animate ? { '--dx': `${dx}px`, '--dy': `${dy}px`, '--delay': `${(i % 7) * 0.04}s` } : undefined}
        />
      ))}
    </svg>
  )
}
