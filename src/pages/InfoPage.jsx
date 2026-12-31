import Button from '../components/Button.jsx'
import { JoinButton } from '../components/Community.jsx'
import KolamChain from '../components/KolamChain.jsx'
import { useLanguage } from '../language.jsx'

// Training, Services, Products, Community and the 404 page share this layout.
export default function InfoPage() {
  const { t, page } = useLanguage()
  const { title, lead, points, primary, secondary } = t.pages[page]
  return (
    <div className="page-width pt-6 pb-16 md:pt-16 md:pb-28">
      <KolamChain className="w-40 md:w-56" />
      <h1 className="mt-6 max-w-[14ch] font-display text-headline font-bold text-balance text-forest">{title}</h1>
      <p className="mt-5 max-w-[36ch] text-lead text-pretty">{lead}</p>

      {points.length > 0 && (
        <dl className="mt-12 border-t border-forest/30 md:mt-20">
          {points.map((point) => (
            <div key={point.title} className="grid gap-1 border-b border-forest/30 py-6 md:grid-cols-12 md:gap-x-10 md:py-8">
              <dt className="text-lead font-semibold text-forest md:col-span-4">{point.title}</dt>
              <dd className="max-w-[48ch] text-lead text-pretty md:col-span-8">{point.text}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {page === '/community' && <JoinButton />}
        {primary && <Button to={primary.to}>{primary.label}</Button>}
        {secondary && <Button to={secondary.to} variant="outline">{secondary.label}</Button>}
      </div>
    </div>
  )
}
