// Runs after `vite build`: writes every page to its own HTML file, plus 404.html,
// robots.txt and, once SITE_URL is set in src/config.js, sitemap.xml.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { render, company, PAGES, SITE_URL, TAMIL_REVIEWED, localPath } = await import(
  pathToFileURL(join(root, 'node_modules/.ssr/entry-server.js')).href
)
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  slogan: company.tagline,
  foundingDate: company.founded,
  telephone: company.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postcode,
    addressCountry: company.address.country,
  },
  sameAs: [company.linkedin],
  ...(SITE_URL && { url: SITE_URL }),
}
const jsonLd = `<script type="application/ld+json">${JSON.stringify(organization)}</script>`

const tamilFonts = readdirSync(join(dist, 'assets'))
  .filter((file) => /^anek-tamil(-display)?-[^-].*\.woff2$/.test(file) && !file.includes('toggle'))
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`)
  .join('')

function writePage(file, path, lang, page) {
  // React puts the title and meta tags first in its output. Move them into <head>.
  const output = render(path)
  const head = output.match(/^(?:<title>.*?<\/title>|<meta [^>]*>|<link [^>]*>)+/)?.[0]
  if (!head?.includes('<title>')) throw new Error(`No title rendered for ${path}`)
  const html = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('</head>', () => `${head}${lang === 'ta' ? tamilFonts : ''}${jsonLd}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${lang}:${page}">${output.slice(head.length)}</div>`)
  mkdirSync(dirname(join(dist, file)), { recursive: true })
  writeFileSync(join(dist, file), html)
}

for (const lang of ['en', 'ta'])
  for (const page of PAGES) {
    const path = localPath(page, lang)
    writePage(join(path, 'index.html'), path, lang, page)
  }
writePage('404.html', '/404', 'en', 404)

let robots = 'User-agent: *\nAllow: /\n'
if (SITE_URL) {
  const urls = (TAMIL_REVIEWED ? ['en', 'ta'] : ['en']).flatMap((lang) => PAGES.map((page) => SITE_URL + localPath(page, lang)))
  writeFileSync(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((url) => `  <url><loc>${url}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
  )
  robots += `\nSitemap: ${SITE_URL}/sitemap.xml\n`
} else {
  console.log('SITE_URL is empty in src/config.js, so sitemap.xml and canonical links were skipped.')
}
writeFileSync(join(dist, 'robots.txt'), robots)
console.log(`Prerendered ${PAGES.length * 2} pages and 404.html`)
