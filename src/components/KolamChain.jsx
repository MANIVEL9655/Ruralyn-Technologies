const DOTS = 5
const xs = Array.from({ length: DOTS }, (_, i) => i * 100)

// One closed line: out over and under the dots, around the last one, and back.
const arc = (from, to, side) => {
  const reach = to > from ? 38 : -38
  return `C${from + reach} ${side * 48} ${to - reach} ${side * 48} ${to} 0`
}
const inner = xs.slice(1, -1)
const last = xs[DOTS - 1]
const LINE = [
  'M-54 3C-52 -52 18 -44 50 0',
  ...inner.map((x, i) => arc(x - 50, x + 50, i % 2 ? -1 : 1)),
  `C${last - 16} ${DOTS % 2 ? -46 : 46} ${last + 52} ${DOTS % 2 ? -50 : 50} ${last + 55} 2`,
  `C${last + 53} ${DOTS % 2 ? 51 : -51} ${last - 18} ${DOTS % 2 ? 45 : -45} ${last - 50} 0`,
  ...[...inner].reverse().map((x, i) => arc(x + 50, x - 50, (inner.length - 1 - i) % 2 ? 1 : -1)),
  'C18 46 -53 50 -54 3Z',
].join('')

// A small complete kolam border, used where the full kolam would be too much. Decorative.
export default function KolamChain({ className = '' }) {
  return (
    <svg viewBox={`-62 -48 ${(DOTS - 1) * 100 + 124} 96`} aria-hidden="true" className={className}>
      <path d={LINE} fill="none" strokeWidth="8" strokeLinejoin="round" className="stroke-green" />
      {xs.map((x) => (
        <circle key={x} cx={x} cy="0" r="10" className="fill-terracotta" />
      ))}
    </svg>
  )
}
