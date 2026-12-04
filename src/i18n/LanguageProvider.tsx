import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readStorage, writeStorage } from '../lib/storage'
import {
  LANG_STORAGE_KEY,
  LanguageContext,
  detectBrowserLang,
  dictionaries,
  isLang,
} from './context'
import type { Lang } from './types'

function initialLang(): Lang {
  const stored = readStorage(LANG_STORAGE_KEY)
  return isLang(stored) ? stored : detectBrowserLang()
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    writeStorage(LANG_STORAGE_KEY, next)
  }, [])

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang])

  return <LanguageContext value={value}>{children}</LanguageContext>
}
