import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export { SITE_URL, TAMIL_REVIEWED } from './config.js'
export { company } from './content.js'
export { PAGES, localPath } from './routes.js'

export const render = (path) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
