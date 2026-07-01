import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/layout/AuthShell'
import { TextField, PhoneField, PasswordField } from '../components/ui/Field'
import Button from '../components/ui/Button'
import { useAuthStore } from '../store/authStore'
import { useT } from '../i18n'

const COUNTRIES = [
  { code: 'UZ', key: 'auth.country_uz', flag: '🇺🇿' },
  { code: 'KZ', key: 'auth.country_kz', flag: '🇰🇿' },
]

export default function Register() {
  const navigate = useNavigate()
  const t = useT()
  const registerUser = useAuthStore((s) => s.register)
  const [username, setUsername] = useState('')
  const [prefix, setPrefix] = useState('+998')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [country, setCountry] = useState('UZ')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError(t('auth.err_mismatch'))
      return
    }
    const fullPhone = `${prefix}${phone.replace(/\s/g, '')}`
    const payload = { username, phone: fullPhone, password, country }
    console.log('register submit', payload)
    setBusy(true)
    try {
      await registerUser(payload)
      navigate('/account')
    } catch (err) {
      const data = err.response?.data
      const msg = data ? Object.values(data).flat().join(' ') : t('auth.err_register')
      setError(msg)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell subtitle={t('auth.register_subtitle')}>
      <form onSubmit={submit}>
        <TextField label={t('auth.username')} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="alisher" />
        <PhoneField prefix={prefix} onPrefixChange={setPrefix} value={phone} onChange={(e) => setPhone(e.target.value)} />
        <PasswordField label={t('auth.password')} value={password} onChange={(e) => setPassword(e.target.value)} />
        <PasswordField label={t('auth.password_repeat')} value={confirm} onChange={(e) => setConfirm(e.target.value)} />

        <div style={{ marginBottom: 14 }}>
          <span style={{ display: 'block', fontSize: 13, color: 'var(--ink3)', marginBottom: 6 }}>{t('auth.country')}</span>
          <div className="flex gap-2">
            {COUNTRIES.map((c) => {
              const active = country === c.code
              return (
                <button
                  type="button"
                  key={c.code}
                  onClick={() => setCountry(c.code)}
                  className="flex-1 flex items-center justify-center gap-2"
                  style={{ padding: '12px', borderRadius: 14, background: active ? 'rgba(124,92,255,.12)' : 'var(--panel)', border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`, color: 'var(--ink)', fontWeight: 600 }}
                >
                  <span style={{ fontSize: 18 }}>{c.flag}</span> {t(c.key)}
                </button>
              )
            })}
          </div>
        </div>

        {error && <div style={{ color: 'var(--pink)', fontSize: 13, marginBottom: 12 }}>{error}</div>}

        <Button type="submit" className="w-full" disabled={busy}>{busy ? t('auth.registering') : t('auth.register')}</Button>
      </form>

      <div className="text-center" style={{ marginTop: 22, color: 'var(--ink3)', fontSize: 14 }}>
        {t('auth.have_account')}{' '}
        <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>{t('auth.login_link')}</Link>
      </div>
    </AuthShell>
  )
}
