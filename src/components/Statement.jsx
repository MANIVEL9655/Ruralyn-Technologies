import { useLanguage } from '../language.jsx'

export default function Statement() {
  const [first, second] = useLanguage().t.statement
  return (
    <section className="bg-forest py-20 md:py-36">
      <p className="page-width font-display text-statement font-bold text-rice">
        <span className="block">{first} </span>
        <span className="block text-leaf">{second}</span>
      </p>
    </section>
  )
}
