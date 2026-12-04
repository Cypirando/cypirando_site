import { useState } from 'react'
import { ExternalLink } from '../components/ExternalLink'
import { ExternalLinkIcon, GithubIcon } from '../components/icons'
import { Section } from '../components/Section'
import { Tag } from '../components/Tag'
import { projects, type Project } from '../data/projects'
import { useLanguage } from '../i18n/context'

function Screenshot({ project }: { project: Project }) {
  const { t } = useLanguage()
  const [failed, setFailed] = useState(false)

  if (!project.image || failed) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-accent-50 to-accent-100 text-5xl font-bold text-accent-700 dark:from-accent-950 dark:to-zinc-900 dark:text-accent-400"
      >
        {project.title.charAt(0)}
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt={t.projects.screenshotAlt(project.title)}
      width={1200}
      height={750}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="aspect-[16/10] w-full bg-zinc-100 object-cover object-top dark:bg-zinc-800"
    />
  )
}

const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-700 underline-offset-4 hover:underline dark:text-accent-400'

export function Projects() {
  const { t, lang } = useLanguage()
  return (
    <Section id="projects" title={t.projects.heading}>
      <p className="-mt-4 mb-10 text-zinc-600 dark:text-zinc-400">{t.projects.intro}</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
          >
            <Screenshot project={project} />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed">{project.description[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-x-5">
                {project.liveUrl && (
                  <ExternalLink href={project.liveUrl} className={linkClass}>
                    <ExternalLinkIcon className="size-4" />
                    {t.projects.live}
                    <span className="sr-only">: {project.title}</span>
                  </ExternalLink>
                )}
                {project.repoUrl && (
                  <ExternalLink href={project.repoUrl} className={linkClass}>
                    <GithubIcon className="size-4" />
                    {t.projects.code}
                    <span className="sr-only">: {project.title}</span>
                  </ExternalLink>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
