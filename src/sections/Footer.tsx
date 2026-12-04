import { site } from '../data/site'
import { useLanguage } from '../i18n/context'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-zinc-600 sm:flex-row sm:justify-between sm:px-6 dark:text-zinc-400">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>{t.footer.builtWith}</p>
      </div>
    </footer>
  )
}
