import Hero from '../components/Hero.jsx'
import { useLanguage } from '../language.jsx'

export default function Home() {
  const { t } = useLanguage()
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      <Hero />
    </main>
  )
}
