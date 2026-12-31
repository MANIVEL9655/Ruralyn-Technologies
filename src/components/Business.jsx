import { useLanguage } from '../language.jsx'
import Button from './Button.jsx'

export default function Business() {
  const { business } = useLanguage().t
  return (
    <section className="on-dark bg-green text-rice">
      <div className="page-width flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between md:py-20">
        <div>
          <h2 className="font-display text-title font-bold text-balance">{business.title}</h2>
          <p className="mt-4 max-w-[52ch] text-lead text-pretty">{business.text}</p>
        </div>
        <div className="flex shrink-0 flex-col sm:flex-row">
          <Button to={business.link.to} variant="light">{business.link.label}</Button>
        </div>
      </div>
    </section>
  )
}
