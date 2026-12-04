export const LANGS = ['en', 'pt'] as const
export type Lang = (typeof LANGS)[number]

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location?: string
  bullets: string[]
}

export interface SkillGroup {
  name: string
  items: string[]
}

/**
 * Shape of every dictionary. `en.ts` and `pt.ts` are both typed with it,
 * so TypeScript fails the build if either one misses (or adds) a key.
 */
export interface Dictionary {
  meta: {
    title: string
    description: string
    ogLocale: string
  }
  a11y: {
    skipToContent: string
    mainNav: string
    openMenu: string
    closeMenu: string
    language: string
    switchToDark: string
    switchToLight: string
    opensInNewTab: string
  }
  nav: {
    about: string
    experience: string
    projects: string
    skills: string
    education: string
    contact: string
  }
  hero: {
    greeting: string
    title: string
    pitch: string
    location: string
    downloadResume: string
    contact: string
    photoAlt: string
  }
  about: {
    heading: string
    paragraphs: string[]
  }
  experience: {
    heading: string
    items: ExperienceItem[]
  }
  projects: {
    heading: string
    intro: string
    live: string
    code: string
    screenshotAlt: (title: string) => string
  }
  skills: {
    heading: string
    groups: SkillGroup[]
  }
  education: {
    heading: string
    educationLabel: string
    degree: { title: string; school: string; detail: string }
    certificationsLabel: string
    certifications: string[]
    languagesLabel: string
    languages: string[]
  }
  contact: {
    heading: string
    intro: string
    email: string
    form: {
      heading: string
      name: string
      email: string
      message: string
      messageHint: string
      send: string
      sending: string
      success: string
      invalid: string
      error: string
    }
  }
  footer: {
    builtWith: string
  }
}
