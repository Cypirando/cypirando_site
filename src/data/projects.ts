import type { Lang } from '../i18n/types'

export interface Project {
  /** Unique, used as React key. */
  id: string
  title: string
  description: Record<Lang, string>
  tags: string[]
  /** Screenshot in public/projects/ (WebP, ~1200×750). Optional: a placeholder is shown without it. */
  image?: string
  liveUrl?: string
  repoUrl?: string
}

/**
 * Add a project by appending an object to this list. Run `npm run images` after
 * dropping a PNG/JPG screenshot into public/projects/ to convert it to WebP.
 */
export const projects: Project[] = [
  {
    id: 'coach-tips',
    title: 'Coach website',
    description: {
      en: 'Landing page for an online fitness coach: responsive layout, dark mode, WhatsApp booking.',
      pt: 'Landing page para coach de treino online: layout responsivo, modo escuro e agendamento pelo WhatsApp.',
    },
    tags: ['React', 'Vercel'],
    image: '/projects/coach-tips.webp',
    liveUrl: 'https://coachtips.vercel.app/',
  },
  // TODO: project 2 — fill in and uncomment.
  // {
  //   id: 'project-2',
  //   title: 'Project 2',
  //   description: { en: '…', pt: '…' },
  //   tags: ['React', 'TypeScript'],
  //   image: '/projects/project-2.webp',
  //   liveUrl: 'https://…',
  //   repoUrl: 'https://github.com/Cypirando/…',
  // },
  // TODO: project 3 — same shape as above.
]
