import { LocalLink, useLanguage } from '../language.jsx'
import Kolam from './Kolam.jsx'

function Tile({ tile, className, titleClass = '', linkClass = '', children }) {
  return (
    <li className={`relative flex flex-col overflow-hidden rounded-lg p-6 md:p-8 ${className}`}>
      <h3 className={`font-display text-title font-bold text-balance ${titleClass}`}>{tile.title}</h3>
      <p className="mt-3 max-w-[32ch] text-lead text-pretty">{tile.text}</p>
      <LocalLink
        to={tile.link.to}
        className={`mt-auto inline-flex min-h-11 items-center self-start pt-6 font-semibold underline decoration-2 underline-offset-6 after:absolute after:inset-0 hover:decoration-4 ${linkClass}`}
      >
        {tile.link.label}
      </LocalLink>
      {children}
    </li>
  )
}

export default function Work() {
  const { work } = useLanguage().t
  return (
    <section className="page-width py-16 md:py-28">
      <h2 className="font-display text-title font-bold text-forest">{work.title}</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-12 md:gap-5">
        <Tile
          tile={work.training}
          className="on-dark min-h-120 bg-forest text-rice md:col-span-7 md:row-span-2 md:min-h-136"
          titleClass="md:text-headline"
          linkClass="text-leaf"
        >
          {/* A corner of the kolam, kept clear of the text and link */}
          <Kolam
            viewBox="-380 -380 400 400"
            line="stroke-rice"
            dot="fill-leaf"
            className="pointer-events-none absolute right-0 bottom-0 w-52 md:w-72"
          />
        </Tile>
        <Tile tile={work.services} className="min-h-56 border border-forest/30 md:col-span-5" titleClass="text-forest" linkClass="text-green" />
        <Tile tile={work.products} className="min-h-56 border border-forest/30 md:col-span-5" titleClass="text-forest" linkClass="text-green" />
        <Tile tile={work.community} className="on-dark min-h-56 bg-green text-rice md:col-span-12">
          {/* One arm of the kolam, on wider screens where there is room beside the text */}
          <Kolam
            viewBox="-380 -165 385 330"
            line="stroke-rice"
            dot="fill-leaf"
            className="pointer-events-none absolute top-0 right-0 hidden h-full md:block"
          />
        </Tile>
      </ul>
    </section>
  )
}
