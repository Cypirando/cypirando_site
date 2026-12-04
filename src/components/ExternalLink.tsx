import type { ComponentProps } from 'react'
import { useLanguage } from '../i18n/context'

/** Link that opens in a new tab and says so to screen readers. */
export function ExternalLink({ children, ...props }: Omit<ComponentProps<'a'>, 'target' | 'rel'>) {
  const { t } = useLanguage()
  return (
    <a target="_blank" rel="noreferrer" {...props}>
      {children}
      <span className="sr-only"> {t.a11y.opensInNewTab}</span>
    </a>
  )
}
