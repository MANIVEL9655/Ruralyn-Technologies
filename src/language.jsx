import { createContext, useContext, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { content, languages } from './content.js'
import { localPath, parsePath } from './routes.js'

const LanguageContext = createContext(null)

// The address decides the language, so each language has pages that can be shared and found.
export function LanguageProvider({ children }) {
  const { lang, page } = parsePath(useLocation().pathname)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const { switchTo, switchLabel } = languages[lang]
  const value = {
    lang,
    page,
    t: content[lang],
    switchTo,
    switchLabel,
    switchPath: localPath(page === 404 ? '/' : page, switchTo),
  }
  return <LanguageContext value={value}>{children}</LanguageContext>
}

export const useLanguage = () => useContext(LanguageContext)

// A link that stays in the current language.
export function LocalLink({ to, ...props }) {
  const { lang, page } = useLanguage()
  return <Link to={localPath(to, lang)} aria-current={to === page ? 'page' : undefined} {...props} />
}
