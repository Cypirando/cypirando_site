import { useState } from 'react'
import { ButtonLink } from '../components/Button'
import { ExternalLink } from '../components/ExternalLink'
import { DownloadIcon, GithubIcon, LinkedinIcon, MapPinIcon, MailIcon } from '../components/icons'
import { site } from '../data/site'
import { useLanguage } from '../i18n/context'

function Portrait({ alt }: { alt: string }) {
  const [failed, setFailed] = useState(false)
  const frame =
    'size-36 shrink-0 overflow-hidden rounded-full ring-4 ring-accent-100 sm:size-48 md:size-56 dark:ring-accent-900/60'

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${frame} flex items-center justify-center bg-gradient-to-br from-accent-600 to-accent-800 text-4xl font-bold text-white sm:text-5xl`}
      >
        FC
      </div>
    )
  }

  return (
    <img
      src={site.photo}
      alt={alt}
      width={224}
      height={224}
      fetchPriority="high"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${frame} bg-zinc-100 object-cover dark:bg-zinc-800`}
    />
  )
}

const socialClass =
  'inline-flex size-11 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'

export function Hero() {
  const { t, lang } = useLanguage()
  return (
    <section id="top" aria-labelledby="hero-heading" className="pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-accent-700 uppercase dark:text-accent-400">
            {t.hero.greeting}
          </p>
          <h1
            id="hero-heading"
            className="mt-2 text-4xl font-extrabold tracking-tight text-balance text-zinc-900 sm:text-5xl dark:text-zinc-50"
          >
            {site.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-zinc-800 sm:text-xl dark:text-zinc-200">
            {t.hero.title}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            {t.hero.pitch}
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <MapPinIcon className="size-4 shrink-0" />
            {t.hero.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink
              href={site.resume[lang]}
              download={`Fabio-Cypriano-${lang === 'pt' ? 'Curriculo' : 'Resume'}.pdf`}
              type="application/pdf"
            >
              <DownloadIcon className="size-4" />
              {t.hero.downloadResume}
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              {t.hero.contact}
            </ButtonLink>
          </div>

          <ul className="mt-6 -ml-2.5 flex items-center gap-1">
            <li>
              <ExternalLink href={site.github} className={socialClass} aria-label="GitHub">
                <GithubIcon />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={site.linkedin} className={socialClass} aria-label="LinkedIn">
                <LinkedinIcon />
              </ExternalLink>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={socialClass} aria-label={t.contact.email}>
                <MailIcon />
              </a>
            </li>
          </ul>
        </div>

        <Portrait alt={t.hero.photoAlt} />
      </div>
    </section>
  )
}
