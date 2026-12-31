import { Navigate, Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import { LanguageProvider } from './language.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Phase 1 only: links to pages that are not built yet stay on the homepage.
            Replace with the real routes and the 404 page. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LanguageProvider>
  )
}
