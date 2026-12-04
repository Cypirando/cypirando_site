import { Section } from '../components/Section'
import { useLanguage } from '../i18n/context'

const labelClass =
  'mb-4 text-sm font-semibold tracking-wide text-zinc-900 uppercase dark:text-zinc-100'

export function Education() {
  const { t } = useLanguage()
  const e = t.education
  return (
    <Section id="education" title={e.heading}>
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <h3 className={labelClass}>{e.educationLabel}</h3>
          <p className="font-medium text-zinc-900 dark:text-zinc-100">{e.degree.title}</p>
          <p className="mt-1 text-sm">{e.degree.school}</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{e.degree.detail}</p>
        </div>
        <div>
          <h3 className={labelClass}>{e.certificationsLabel}</h3>
          <ul className="space-y-2 text-sm">
            {e.certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={labelClass}>{e.languagesLabel}</h3>
          <ul className="space-y-2 text-sm">
            {e.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
