import { Section } from '../components/Section'
import { Tag } from '../components/Tag'
import { useLanguage } from '../i18n/context'

export function Skills() {
  const { t } = useLanguage()
  return (
    <Section id="skills" title={t.skills.heading} className="bg-zinc-50 dark:bg-zinc-900/40">
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {t.skills.groups.map((group) => (
          <div key={group.name}>
            <h3 className="mb-3 text-sm font-semibold tracking-wide text-zinc-900 uppercase dark:text-zinc-100">
              {group.name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
