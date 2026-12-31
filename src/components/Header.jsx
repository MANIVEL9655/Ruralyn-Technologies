import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { LOGO_SRC } from '../config.js'
import { company } from '../content.js'
import { useLanguage } from '../language.jsx'

function Logo() {
  if (LOGO_SRC) return <img src={LOGO_SRC} alt={company.name} className="h-9 w-auto" />
  const [first, ...rest] = company.name.split(' ')
  return (
    <span className="text-body leading-none whitespace-nowrap text-forest min-[22rem]:text-[1.1875rem] sm:text-[1.375rem]">
      <strong className="font-bold">{first}</strong> {rest.join(' ')}
    </span>
  )
}

export default function Header() {
  const { t, switchTo, switchLabel, switchLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="relative border-b border-forest/20">
      <a
        href="#main"
        className="absolute top-2 left-2 z-20 -translate-y-20 rounded-md bg-forest px-4 py-3 text-rice focus:translate-y-0"
      >
        {t.header.skip}
      </a>

      <div className="page-width flex h-16 items-center justify-between gap-2 lg:h-20">
        <Link to="/" lang="en" className="flex min-h-11 items-center">
          <Logo />
        </Link>

        <div className="flex items-center gap-1 lg:gap-8">
          <nav aria-label={t.header.navLabel} className="hidden lg:block">
            <ul className="flex gap-7">
              {t.header.nav.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex min-h-11 items-center text-ink underline-offset-8 hover:text-green hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            lang={switchTo}
            onClick={switchLanguage}
            className={`min-h-11 min-w-11 cursor-pointer rounded-md px-1 font-semibold min-[22rem]:px-2 text-green hover:text-forest lg:border lg:border-forest/30 lg:px-4 ${
              switchTo === 'ta' ? 'font-toggle' : ''
            }`}
          >
            {switchLabel}
          </button>

          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="-mr-1 min-h-11 min-w-11 cursor-pointer rounded-md px-1 font-semibold text-forest min-[22rem]:-mr-2 min-[22rem]:px-2 lg:hidden"
          >
            {open ? t.header.close : t.header.menu}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t.header.navLabel}
        hidden={!open}
        className="absolute inset-x-0 top-full z-10 bg-forest text-rice lg:hidden"
      >
        <ul className="page-width py-3">
          {t.header.nav.map(({ label, to }) => (
            <li key={to} className="border-b border-rice/20 last:border-0">
              <Link
                to={to}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center text-lead font-semibold focus-visible:outline-leaf"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
