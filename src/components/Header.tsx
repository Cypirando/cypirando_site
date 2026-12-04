import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/context'
import type { Dictionary } from '../i18n/types'
import { IconButton } from './Button'
import { CloseIcon, MenuIcon } from './icons'
import { LanguageToggle } from './LanguageToggle'
import { ThemeToggle } from './ThemeToggle'

const sections = [
  'about',
  'experience',
  'projects',
  'skills',
  'education',
  'contact',
] as const satisfies readonly (keyof Dictionary['nav'])[]

const linkClass =
  'rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'

export function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/85 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/85">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-accent-700 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t.a11y.skipToContent}
      </a>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-5 sm:px-6">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          aria-label="FC — Fábio Cypriano"
        >
          FC<span className="text-accent-700 dark:text-accent-400">.</span>
        </a>

        <nav aria-label={t.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sections.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass}>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <LanguageToggle />
          <ThemeToggle />
          <IconButton
            ref={menuButton}
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label={t.a11y.mainNav}
        hidden={!open}
        className="border-t border-zinc-200 md:hidden dark:border-zinc-800"
      >
        <ul className="mx-auto flex max-w-5xl flex-col px-3 py-2">
          {sections.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className={`block ${linkClass}`} onClick={() => setOpen(false)}>
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
