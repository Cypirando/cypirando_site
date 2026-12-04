import { useLanguage } from '../i18n/context'
import { useTheme } from '../theme/context'
import { IconButton } from './Button'
import { MoonIcon, SunIcon } from './icons'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'
  return (
    <IconButton
      onClick={toggleTheme}
      aria-label={isDark ? t.a11y.switchToLight : t.a11y.switchToDark}
      title={isDark ? t.a11y.switchToLight : t.a11y.switchToDark}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  )
}
