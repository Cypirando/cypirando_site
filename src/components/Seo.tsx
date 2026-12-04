import { useLanguage } from '../i18n/context'

/**
 * Per-language head tags. React 19 hoists <title> and <meta> into <head> from
 * anywhere in the tree. Static English fallbacks for crawlers that don't run JS
 * live in index.html (marked data-static-seo) and are removed on startup.
 */
export function Seo() {
  const { t, lang } = useLanguage()
  const alternate = lang === 'pt' ? 'en_US' : 'pt_BR'
  return (
    <>
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      <meta property="og:title" content={t.meta.title} />
      <meta property="og:description" content={t.meta.description} />
      <meta property="og:locale" content={t.meta.ogLocale} />
      <meta property="og:locale:alternate" content={alternate} />
      <meta name="twitter:title" content={t.meta.title} />
      <meta name="twitter:description" content={t.meta.description} />
    </>
  )
}
