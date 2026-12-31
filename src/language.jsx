import { createContext, useContext, useEffect, useState } from 'react'
import { content, languages } from './content.js'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'ruralyn-language'

function savedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved in content ? saved : 'en'
  } catch {
    return 'en' // storage is blocked in some private browsing modes
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(savedLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // the choice simply lasts for this visit
    }
  }, [lang])

  const { switchTo, switchLabel } = languages[lang]
  const value = {
    t: content[lang],
    switchTo,
    switchLabel,
    switchLanguage: () => setLang(switchTo),
  }
  return <LanguageContext value={value}>{children}</LanguageContext>
}

export const useLanguage = () => useContext(LanguageContext)
