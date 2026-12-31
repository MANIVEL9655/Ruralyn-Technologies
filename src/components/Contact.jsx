import { CONTACT_EMAIL, WHATSAPP_LINK } from '../config.js'
import { company } from '../content.js'
import { useLanguage } from '../language.jsx'
import ContactForm from './ContactForm.jsx'

export default function Contact({ heading: Heading = 'h2' }) {
  const { contact } = useLanguage().t
  return (
    <section className="page-width grid gap-12 py-16 md:py-28 lg:grid-cols-2 lg:gap-x-16">
      <div>
        <Heading className="font-display text-title font-bold text-forest">{contact.title}</Heading>
        <p className="mt-3 text-lead text-pretty">{contact.text}</p>

        <p className="mt-10 font-mono text-label">{contact.callLabel}</p>
        <a
          href={`tel:${company.phone.replaceAll(' ', '')}`}
          className="mt-1 inline-block py-2 font-display text-[clamp(2.25rem,6.5vw,5rem)] leading-none font-bold whitespace-nowrap text-green underline decoration-2 underline-offset-8 hover:text-forest"
        >
          {company.phone}
        </a>
        {WHATSAPP_LINK && (
          <p className="mt-4">
            <a
              href={WHATSAPP_LINK}
              className="inline-flex min-h-11 items-center font-semibold text-green underline decoration-2 underline-offset-6 hover:text-forest"
            >
              {contact.whatsapp}
            </a>
          </p>
        )}

        <p className="mt-8 font-mono text-label">{contact.visitLabel}</p>
        <address className="mt-1 text-lead not-italic">{contact.address}</address>
      </div>
      {CONTACT_EMAIL && <ContactForm heading={Heading === 'h1' ? 'h2' : 'h3'} />}
    </section>
  )
}
