import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { parsePath } from './routes.js'
import './index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Prerendered pages are taken over as they are. If the host answered with a different page
// (for example its 404 file), or in development, render from scratch.
const { lang, page } = parsePath(window.location.pathname)
if (root.dataset.page === `${lang}:${page}`) hydrateRoot(root, app)
else {
  document.head.querySelectorAll('title, meta[name="description"], meta[name="robots"], meta[property]').forEach((tag) => tag.remove())
  createRoot(root).render(app)
}
