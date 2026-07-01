import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/layout/AuthShell'
import { PhoneField, PasswordField } from '../components/ui/Field'
import Button from '../components/ui/Button'
import { TelegramIcon, GoogleIcon } from '../components/ui/Icons'
import { useAuthStore } from '../store/authStore'
import { useT } from '../i18n'

export default function Login() {
  const navigate = useNavigate()
  const t = useT()
  const login = useAuthStore((s) => s.login)
  const [prefix, setPrefix] = useState('+998')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    const username = `${prefix}${phone.replace(/\s/g, '')}`
    console.log('login submit', { username })
    setBusy(true)
    try {
      // The backend logs in on username OR phone — send the full phone.
      await login({ username, password })
      navigate('/account')
    } catch (err) {
      setError(err.response?.data?.detail || t('auth.err_login'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell subtitle={t('auth.login_subtitle')}>
      <form onSubmit={submit}>
        <PhoneField prefix={prefix} onPrefixChange={setPrefix} value={phone} onChange={(e) => setPhone(e.target.value)} />
        <PasswordField label={t('auth.password')} value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <div style={{ color: 'var(--pink)', fontSize: 13, marginBottom: 12 }}>{error}</div>}

        <Button type="submit" className="w-full" disabled={busy}>{busy ? t('auth.logging_in') : t('auth.login')}</Button>
      </form>

      <Divider label={t('common.or')} />

      <Button variant="dark" className="w-full" style={{ marginBottom: 12 }}>
        <TelegramIcon size={20} className="text-[#38B0E3]" /> {t('auth.telegram')}
      </Button>
      <Button variant="ghost" className="w-full">
        <GoogleIcon size={18} /> {t('auth.google')}
      </Button>

      <div className="text-center" style={{ marginTop: 22, color: 'var(--ink3)', fontSize: 14 }}>
        {t('auth.no_account')}{' '}
        <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>{t('auth.register_link')}</Link>
      </div>
    </AuthShell>
  )
}

function Divider({ label }) {
  return (
    <div className="flex items-center gap-3" style={{ margin: '20px 0' }}>
      <span className="flex-1" style={{ height: 1, background: 'var(--line)' }} />
      <span style={{ color: 'var(--ink3)', fontSize: 13 }}>{label}</span>
      <span className="flex-1" style={{ height: 1, background: 'var(--line)' }} />
    </div>
  )
}
