import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfileStore, avatarLetter } from '../store/profileStore'
import { useSettingsStore } from '../store/settingsStore'
import { useThemeStore } from '../store/themeStore'
import { useCurrencyStore } from '../store/currencyStore'
import { useAuthStore } from '../store/authStore'
import { useLangStore, LANGUAGES, useT } from '../i18n'
import { LOCATIONS, CITIES } from '../data/locations'
import { TextField, PhoneField } from '../components/ui/Field'
import Toggle from '../components/ui/Toggle'
import Button from '../components/ui/Button'
import { BackIcon, StoreIcon, LockerIcon, SunIcon, MoonIcon } from '../components/ui/Icons'

const firstMatch = (mode, city) =>
  LOCATIONS.find((l) => l.type === mode && l.city === city) || null

// A titled settings card.
function Card({ title, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--ink3)', marginBottom: 10 }}>{title}</div>
      <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 16, padding: 16 }}>{children}</div>
    </div>
  )
}

// Generic segmented control.
function Segmented({ options, value, onChange }) {
  return (
    <div className="flex gap-1" style={{ background: 'var(--inset)', borderRadius: 12, padding: 4 }}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className="flex-1 flex items-center justify-center gap-1.5"
            style={{ padding: '9px 6px', borderRadius: 9, fontSize: 13, fontWeight: 600, color: active ? '#fff' : 'var(--ink2)', background: active ? 'var(--accent)' : 'transparent', transition: 'background .15s' }}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="shrink-0"
      style={{ fontSize: 13, padding: '7px 14px', borderRadius: 999, whiteSpace: 'nowrap', color: active ? '#fff' : 'var(--ink2)', background: active ? 'var(--accent)' : 'transparent', border: `1px solid ${active ? 'transparent' : 'var(--line)'}` }}
    >
      {children}
    </button>
  )
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <div className="flex items-center justify-between" style={{ padding: '10px 0' }}>
      <span style={{ color: 'var(--ink)', fontSize: 14 }}>{label}</span>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  )
}

export default function Settings() {
  const navigate = useNavigate()
  const t = useT()

  // --- Profile (local draft, saved on demand) ---
  const profile = useProfileStore()
  const updateProfile = useProfileStore((s) => s.update)
  const [draft, setDraft] = useState({
    name: profile.name,
    username: profile.username,
    phonePrefix: profile.phonePrefix,
    phone: profile.phone,
    country: profile.country,
    telegram: profile.telegram,
  })
  const [saved, setSaved] = useState(false)
  const setField = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const saveProfile = () => {
    updateProfile(draft)
    setSaved(true)
    setTimeout(() => setSaved(false), 1600)
  }

  // --- Appearance / defaults (live stores) ---
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const setTheme = (v) => {
    if (v !== theme) toggleTheme()
  }
  const lang = useLangStore((s) => s.lang)
  const setLang = useLangStore((s) => s.setLang)
  const currency = useCurrencyStore((s) => s.currency)
  const setCurrency = useCurrencyStore((s) => s.setCurrency)

  // --- Default location ---
  const settings = useSettingsStore()
  const updateSettings = useSettingsStore((s) => s.update)
  const points = LOCATIONS.filter((l) => l.type === settings.defaultFulfillment && l.city === settings.defaultCity)
  const setMode = (mode) => updateSettings({ defaultFulfillment: mode, defaultLocationId: firstMatch(mode, settings.defaultCity)?.id ?? null })
  const setCity = (city) => updateSettings({ defaultCity: city, defaultLocationId: firstMatch(settings.defaultFulfillment, city)?.id ?? null })

  const logout = useAuthStore((s) => s.logout)

  return (
    <div className="mx-auto" style={{ maxWidth: 620, padding: '8px 16px 40px' }}>
      {/* Header */}
      <div className="flex items-center gap-3" style={{ padding: '8px 0 18px' }}>
        <button onClick={() => navigate(-1)} className="flex items-center justify-center active:scale-95" style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--ink)' }}>
          <BackIcon size={20} />
        </button>
        <h1 className="font-display" style={{ fontSize: 24, fontWeight: 800, color: 'var(--ink)' }}>{t('settings.title')}</h1>
      </div>

      {/* Profile */}
      <Card title={t('settings.profile')}>
        <div className="flex items-center gap-3" style={{ marginBottom: 16 }}>
          <div className="flex items-center justify-center font-display" style={{ width: 56, height: 56, borderRadius: 999, background: 'linear-gradient(135deg,#7C5CFF,#38E1FF)', color: '#fff', fontSize: 24, fontWeight: 900 }}>
            {avatarLetter(draft.name)}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--ink)' }}>{draft.name || '—'}</div>
            <div className="font-mono" style={{ fontSize: 12, color: 'var(--ink3)' }}>@{draft.username || 'user'}</div>
          </div>
        </div>

        <TextField label={t('settings.name')} value={draft.name} onChange={(e) => setField('name', e.target.value)} />
        <TextField label={t('auth.username')} value={draft.username} onChange={(e) => setField('username', e.target.value)} />
        <PhoneField prefix={draft.phonePrefix} onPrefixChange={(v) => setField('phonePrefix', v)} value={draft.phone} onChange={(e) => setField('phone', e.target.value)} />
        <TextField label={t('settings.telegram')} value={draft.telegram} onChange={(e) => setField('telegram', e.target.value)} placeholder="@username" />

        <div style={{ marginBottom: 14 }}>
          <span style={{ display: 'block', fontSize: 13, color: 'var(--ink3)', marginBottom: 6 }}>{t('auth.country')}</span>
          <Segmented
            value={draft.country}
            onChange={(v) => setField('country', v)}
            options={[
              { value: 'UZ', label: `🇺🇿 ${t('auth.country_uz')}` },
              { value: 'KZ', label: `🇰🇿 ${t('auth.country_kz')}` },
            ]}
          />
        </div>

        <Button className="w-full" onClick={saveProfile} style={{ marginTop: 4 }}>
          {saved ? t('settings.saved') : t('settings.save')}
        </Button>
      </Card>

      {/* Appearance */}
      <Card title={t('settings.appearance')}>
        <Label>{t('settings.theme')}</Label>
        <Segmented
          value={theme}
          onChange={setTheme}
          options={[
            { value: 'dark', label: t('settings.dark'), icon: <MoonIcon size={16} /> },
            { value: 'light', label: t('settings.light'), icon: <SunIcon size={16} /> },
          ]}
        />

        <Label style={{ marginTop: 16 }}>{t('settings.language')}</Label>
        <Segmented value={lang} onChange={setLang} options={LANGUAGES.map((l) => ({ value: l.code, label: l.label }))} />

        <Label style={{ marginTop: 16 }}>{t('settings.currency')}</Label>
        <Segmented
          value={currency}
          onChange={setCurrency}
          options={[
            { value: 'UZS', label: 'сум' },
            { value: 'KZT', label: '₸' },
          ]}
        />
      </Card>

      {/* Default location */}
      <Card title={t('settings.default_location')}>
        <Segmented
          value={settings.defaultFulfillment}
          onChange={setMode}
          options={[
            { value: 'branch', label: t('checkout.pickup'), icon: <StoreIcon size={16} /> },
            { value: 'postamat', label: t('checkout.postamat'), icon: <LockerIcon size={16} /> },
          ]}
        />

        <Label style={{ marginTop: 16 }}>{t('checkout.city')}</Label>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {CITIES.map((c) => (
            <Chip key={c} active={settings.defaultCity === c} onClick={() => setCity(c)}>{c}</Chip>
          ))}
        </div>

        <Label style={{ marginTop: 16 }}>{t('settings.default_point')}</Label>
        <div className="flex flex-col gap-2">
          {points.map((p) => {
            const active = settings.defaultLocationId === p.id
            return (
              <button
                key={p.id}
                onClick={() => updateSettings({ defaultLocationId: p.id })}
                className="text-left"
                style={{ background: 'var(--inset)', border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`, borderRadius: 12, padding: '10px 12px' }}
              >
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--ink)' }}>{p.name}</div>
                <div style={{ color: 'var(--ink3)', fontSize: 12 }}>{p.addr} · <span className="font-mono" style={{ color: 'var(--green)' }}>{p.hours}</span></div>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Notifications */}
      <Card title={t('settings.notifications')}>
        <ToggleRow label={t('settings.notify_drops')} checked={settings.notifyDrops} onChange={(v) => updateSettings({ notifyDrops: v })} />
        <div style={{ height: 1, background: 'var(--line)' }} />
        <ToggleRow label={t('settings.notify_orders')} checked={settings.notifyOrders} onChange={(v) => updateSettings({ notifyOrders: v })} />
        <div style={{ height: 1, background: 'var(--line)' }} />
        <ToggleRow label={t('settings.newsletter')} checked={settings.newsletter} onChange={(v) => updateSettings({ newsletter: v })} />
      </Card>

      <Button
        variant="outlined"
        className="w-full"
        style={{ color: 'var(--pink)', borderColor: 'var(--line)' }}
        onClick={() => {
          logout()
          navigate('/login')
        }}
      >
        {t('settings.logout')}
      </Button>
    </div>
  )
}

function Label({ children, style }) {
  return <span style={{ display: 'block', fontSize: 13, color: 'var(--ink3)', marginBottom: 6, ...style }}>{children}</span>
}
