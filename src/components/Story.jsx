import { useLanguage } from '../language.jsx'
import Kolam from './Kolam.jsx'

// The kolam stays in view while the three steps scroll past it. See .kolam-story in index.css.
export default function Story() {
  const { story } = useLanguage().t
  return (
    <section className="kolam-story on-dark bg-forest text-rice">
      <div className="page-width md:grid md:grid-cols-2 md:gap-x-16">
        <div className="sticky top-0 z-10 bg-forest py-5 md:order-last md:flex md:h-svh md:items-center md:py-0">
          <Kolam
            bloom
            line="stroke-rice"
            dot="fill-rice"
            className="mx-auto h-[38svh] max-w-full md:h-auto md:max-h-[80svh] md:w-full"
          />
        </div>
        <div>
          <h2 className="sr-only">{story.title}</h2>
          <ol>
            {story.steps.map((step) => (
              <li key={step.title} className="flex min-h-[54svh] flex-col justify-center py-8 md:min-h-svh">
                <h3 className="font-display text-hero font-bold">{step.title}</h3>
                <p className="mt-4 max-w-[30ch] text-lead text-pretty">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
