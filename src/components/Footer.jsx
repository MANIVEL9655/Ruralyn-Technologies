import { company } from '../content.js'
import { LocalLink, useLanguage } from '../language.jsx'

const link = 'inline-flex min-h-11 items-center underline-offset-6 hover:underline'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="on-dark bg-forest text-rice">
      <div className="page-width grid gap-10 py-14 md:grid-cols-[1fr_auto] md:gap-x-16 md:py-20">
        <div>
          <p lang="en" className="font-display text-title font-bold">{company.name}</p>
          <address className="mt-2 not-italic">{t.contact.address}</address>
          <a href={`tel:${company.phone.replaceAll(' ', '')}`} className={link}>{company.phone}</a>
        </div>
        <nav aria-label={t.footer.navLabel}>
          <ul className="grid grid-cols-2 gap-x-10 md:grid-cols-3">
            {t.nav.map(({ label, to }) => (
              <li key={to}>
                <LocalLink to={to} className={link}>{label}</LocalLink>
              </li>
            ))}
            <li>
              <a href={company.linkedin} className={link}>{t.footer.linkedin}</a>
            </li>
          </ul>
        </nav>
        <p className="border-t border-rice/25 pt-6 font-mono text-label md:col-span-2">{t.footer.copyright}</p>
      </div>
    </footer>
  )
}
