import { useThemeStore } from '../../store/themeStore'
import { SunIcon, MoonIcon } from './Icons'

// Sun shown in dark mode (tap → light); moon shown in light mode (tap → dark).
export default function ThemeToggle({ size = 20, className = '' }) {
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)

  return (
    <button
      onClick={toggleTheme}
      aria-label="Сменить тему"
      className={`inline-flex items-center justify-center active:scale-95 ${className}`}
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
