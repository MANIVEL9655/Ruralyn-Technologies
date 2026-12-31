import { SITE_URL, TAMIL_REVIEWED } from '../config.js'
import { company } from '../content.js'
import { useLanguage } from '../language.jsx'
import { localPath } from '../routes.js'

// React places these tags in <head>.
export default function Meta() {
  const { t, lang, page } = useLanguage()
  const { title, description } = t.meta[page]
  const hidden = page === 404 || (lang === 'ta' && !TAMIL_REVIEWED)
  const url = SITE_URL && page !== 404 ? SITE_URL + localPath(page, lang) : ''

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {hidden && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={lang === 'ta' ? 'ta_IN' : 'en_IN'} />
      {url && <link rel="canonical" href={url} />}
      {url && <meta property="og:url" content={url} />}
      {url && <meta property="og:image" content={`${SITE_URL}/og.png`} />}
    </>
  )
}
