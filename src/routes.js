// Every page exists in English at its own path and in Tamil under /ta.
export const PAGES = ['/', '/training', '/services', '/products', '/community', '/contact']

export function localPath(page, lang) {
  if (lang === 'en') return page
  return page === '/' ? '/ta' : `/ta${page}`
}

// '/ta/training/' -> { lang: 'ta', page: '/training' }. Unknown addresses give page 404.
export function parsePath(pathname) {
  const isTamil = /^\/ta(\/|$)/.test(pathname)
  const rest = (isTamil ? pathname.slice(3) : pathname).replace(/\/+$/, '') || '/'
  return { lang: isTamil ? 'ta' : 'en', page: PAGES.includes(rest) ? rest : 404 }
}
