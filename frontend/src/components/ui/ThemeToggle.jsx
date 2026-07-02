import { useThemeStore } from '../../store/themeStore'
import { SunIcon, MoonIcon } from './Icons'
import { useT } from '../../i18n'

// Sun shown in dark mode (tap → light); moon shown in light mode (tap → dark).
export default function ThemeToggle({ size = 20, className = '' }) {
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const t = useT()

  return (
    <button
      onClick={toggleTheme}
      aria-label={t('a11y.theme')}
      className={`inline-flex items-center justify-center transition-opacity hover:opacity-70 active:scale-95 ${className}`}
      style={{
        width: 38,
        height: 38,
        borderRadius: 12,
        background: 'var(--panel)',
        border: '1px solid var(--line)',
        color: 'var(--ink)',
      }}
    >
      {theme === 'dark' ? <SunIcon size={size} /> : <MoonIcon size={size} />}
    </button>
  )
}
