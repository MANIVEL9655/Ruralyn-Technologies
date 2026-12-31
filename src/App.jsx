import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Meta from './components/Meta.jsx'
import { LanguageProvider, useLanguage } from './language.jsx'
import ContactPage from './pages/ContactPage.jsx'
import Home from './pages/Home.jsx'
import InfoPage from './pages/InfoPage.jsx'

function Page() {
  const { page } = useLanguage()
  if (page === '/') return <Home />
  if (page === '/contact') return <ContactPage />
  return <InfoPage key={page} />
}

function Main() {
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const main = useRef(null)
  const previousPath = useRef(pathname)

  // After following a link, start the new page at the top and move screen readers to it.
  // Back and forward keep the browser's own scroll position.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (navigation === 'POP') return
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname, navigation])

  return (
    <main id="main" ref={main} tabIndex={-1} className="outline-none">
      <Page />
    </main>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Meta />
      <Header />
      <Main />
      <Footer />
    </LanguageProvider>
  )
}
