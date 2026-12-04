import { useLanguage } from '../i18n/context'
import { LANGS } from '../i18n/types'

const labels = { en: 'EN', pt: 'PT' } as const
const names = { en: 'English', pt: 'Português' } as const

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()
  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className="flex items-center rounded-full border border-zinc-200 p-0.5 text-xs font-semibold dark:border-zinc-700"
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code === 'pt' ? 'pt-BR' : 'en'}
          aria-pressed={lang === code}
          aria-label={`${labels[code]} — ${names[code]}`}
          onClick={() => setLang(code)}
          className={`min-h-9 min-w-10 rounded-full px-2.5 transition-colors ${
            lang === code
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
          }`}
        >
          {labels[code]}
        </button>
      ))}
    </div>
  )
}
