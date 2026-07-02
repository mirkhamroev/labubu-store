import { useNavigate } from 'react-router-dom'
import { useT } from '../i18n'
import SettingsPanel from '../components/settings/SettingsPanel'
import { BackIcon } from '../components/ui/Icons'

// Mobile-only settings page. On the web the same controls live in the Account
// sidebar (see Account.jsx); /settings redirects to /account on desktop.
export default function Settings() {
  const navigate = useNavigate()
  const t = useT()

  return (
    <div className="mx-auto" style={{ maxWidth: 620, padding: '8px 16px 40px' }}>
      {/* Header */}
      <div className="flex items-center gap-3" style={{ padding: '8px 0 18px' }}>
        <button onClick={() => navigate(-1)} aria-label={t('a11y.back')} className="flex items-center justify-center active:scale-95" style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--ink)' }}>
          <BackIcon size={20} />
        </button>
        <h1 className="font-display" style={{ fontSize: 24, fontWeight: 800, color: 'var(--ink)' }}>{t('settings.title')}</h1>
      </div>

      <SettingsPanel />
    </div>
  )
}
