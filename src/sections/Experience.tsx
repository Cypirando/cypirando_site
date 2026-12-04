import { Section } from '../components/Section'
import { useLanguage } from '../i18n/context'

export function Experience() {
  const { t } = useLanguage()
  return (
    <Section
      id="experience"
      title={t.experience.heading}
      className="bg-zinc-50 dark:bg-zinc-900/40"
    >
      <ol className="relative ml-1.5 border-l border-zinc-300 dark:border-zinc-700">
        {t.experience.items.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="relative pb-12 pl-7 last:pb-0 sm:pl-9"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-white bg-accent-600 dark:border-zinc-950 dark:bg-accent-400"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {item.role}
                <span className="font-normal text-zinc-600 dark:text-zinc-400">
                  {' '}
                  · {item.company}
                </span>
              </h3>
              <p className="shrink-0 text-sm font-medium text-accent-700 dark:text-accent-400">
                {item.period}
              </p>
            </div>
            {item.location && (
              <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{item.location}</p>
            )}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-zinc-400 dark:marker:text-zinc-600">
              {item.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
