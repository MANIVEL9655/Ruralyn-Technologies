import { useLanguage } from '../language.jsx'
import Button from './Button.jsx'
import Kolam from './Kolam.jsx'

export default function Hero() {
  const { hero } = useLanguage().t

  return (
    <section className="page-width grid grid-cols-[1fr_auto] gap-x-6 overflow-x-clip pt-5 pb-12 md:grid-cols-[1fr_38%] md:gap-x-10 md:pt-10 md:pb-20 lg:grid-cols-[1fr_33%] min-[90rem]:grid-cols-[1fr_38%]">
      <p className="self-end pb-2 font-mono text-label text-balance text-forest md:order-last md:col-span-2 md:pt-12 md:pb-0">
        {hero.place}
      </p>
      <Kolam
        animate
        className="w-44 overflow-visible md:col-start-2 md:row-span-2 md:row-start-1 md:w-full md:self-center"
      />
      <h1 className="col-span-2 mt-5 font-display text-hero font-bold text-forest md:col-span-1 md:mt-0 md:self-end">
        {hero.tagline}
      </h1>
      <div className="col-span-2 mt-5 md:col-span-1 md:mt-8">
        <p className="text-lead">
          {hero.mission.map((line) => (
            <span key={line} className="block text-balance">
              {line}{' '}
            </span>
          ))}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-8">
          <Button to={hero.primary.to}>{hero.primary.label}</Button>
          <Button to={hero.secondary.to} variant="outline">{hero.secondary.label}</Button>
        </div>
      </div>
    </section>
  )
}
