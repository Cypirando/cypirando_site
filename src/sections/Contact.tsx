import type { ReactNode } from 'react'
import { ExternalLink } from '../components/ExternalLink'
import { GithubIcon, LinkedinIcon, MailIcon } from '../components/icons'
import { Section } from '../components/Section'
import { site } from '../data/site'
import { useLanguage } from '../i18n/context'

function ContactItem({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <li className="flex items-center gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-700 dark:bg-accent-950 dark:text-accent-400">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-wide text-zinc-600 uppercase dark:text-zinc-400">
          {label}
        </p>
        <div className="truncate font-medium text-zinc-900 dark:text-zinc-100">{children}</div>
      </div>
    </li>
  )
}

const linkClass =
  'underline-offset-4 hover:text-accent-700 hover:underline dark:hover:text-accent-400'

export function Contact({ form }: { form?: ReactNode }) {
  const { t } = useLanguage()
  return (
    <Section id="contact" title={t.contact.heading} className="bg-zinc-50 dark:bg-zinc-900/40">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="max-w-md text-base leading-relaxed sm:text-lg">{t.contact.intro}</p>
          <ul className="mt-8 space-y-5">
            <ContactItem icon={<MailIcon />} label={t.contact.email}>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </ContactItem>
            <ContactItem icon={<LinkedinIcon />} label="LinkedIn">
              <ExternalLink href={site.linkedin} className={linkClass}>
                {site.linkedin.replace(/^https:\/\/(www\.)?/, '')}
              </ExternalLink>
            </ContactItem>
            <ContactItem icon={<GithubIcon />} label="GitHub">
              <ExternalLink href={site.github} className={linkClass}>
                {site.github.replace(/^https:\/\//, '')}
              </ExternalLink>
            </ContactItem>
          </ul>
        </div>
        {form}
      </div>
    </Section>
  )
}
