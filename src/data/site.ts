import type { Lang } from '../i18n/types'

/** Language-independent personal data. Translated text lives in src/i18n. */
export const site = {
  name: 'Fábio Cypriano',
  url: 'https://cypirando.vercel.app',
  email: 'fabiocypriano@gmail.com',
  linkedin: 'https://www.linkedin.com/in/cypirando',
  github: 'https://github.com/Cypirando',
  /** Put the photo at public/me.webp. Until it exists, the hero shows initials. */
  photo: '/me.webp',
  resume: {
    en: '/resume-en.pdf',
    pt: '/resume-pt.pdf',
  } satisfies Record<Lang, string>,
}
