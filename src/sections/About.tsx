import { Section } from '../components/Section'
import { useLanguage } from '../i18n/context'

export function About() {
  const { t } = useLanguage()
  return (
    <Section id="about" title={t.about.heading}>
      <div className="max-w-3xl space-y-5 text-base leading-relaxed text-pretty sm:text-lg">
        {t.about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  )
}
