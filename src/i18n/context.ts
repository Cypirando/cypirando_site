import { createContext, use } from 'react'
import { en } from './en'
import { pt } from './pt'
import { LANGS, type Dictionary, type Lang } from './types'

export const dictionaries: Record<Lang, Dictionary> = { en, pt }

export const LANG_STORAGE_KEY = 'lang'

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value)
}

/** Browser language: `pt*` → PT, anything else → EN. */
export function detectBrowserLang(): Lang {
  const preferred = navigator.languages?.[0] ?? navigator.language ?? ''
  return preferred.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export interface LanguageContextValue {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const value = use(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return value
}
