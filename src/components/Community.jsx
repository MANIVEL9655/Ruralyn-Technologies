import { WHATSAPP_LINK } from '../config.js'
import { useLanguage } from '../language.jsx'
import Button from './Button.jsx'

export function JoinButton() {
  const { community } = useLanguage().t
  if (WHATSAPP_LINK) return <Button href={WHATSAPP_LINK}>{community.join}</Button>
  return <Button to={community.ask.to}>{community.ask.label}</Button>
}

export default function Community() {
  const { community } = useLanguage().t
  return (
    <section className="page-width grid gap-6 py-16 md:grid-cols-12 md:gap-x-10 md:py-32">
      <h2 className="font-display text-headline font-bold text-balance text-forest md:col-span-7">
        {community.title}
      </h2>
      <div className="md:col-span-5 md:pt-3">
        <p className="max-w-[40ch] text-lead text-pretty">{community.text}</p>
        <div className="mt-8 flex flex-col sm:flex-row">
          <JoinButton />
        </div>
      </div>
    </section>
  )
}
