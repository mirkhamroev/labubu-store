import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PRODUCTS, RARITY } from '../data/products'
import { useCurrencyStore } from '../store/currencyStore'
import { useProfileStore, avatarLetter } from '../store/profileStore'
import { useAuthStore } from '../store/authStore'
import ToyFigure from '../components/ui/ToyFigure'
import RarityBadge from '../components/ui/RarityBadge'
import { GearIcon, PlusIcon, GridIcon, UserIcon, SunIcon, PinIcon, BellIcon, LogoutIcon } from '../components/ui/Icons'
import { useIsMobile } from '../hooks/useIsMobile'
import { ProfileSection, AppearanceSection, DefaultLocationSection, NotificationsSection } from '../components/settings/SettingsPanel'
import { useT } from '../i18n'

// Owned collection cells. `dup` marks a duplicate.
const OWNED = [
  { p: PRODUCTS[1], dup: false },
  { p: PRODUCTS[6], dup: false },
  { p: PRODUCTS[0], dup: false }, // secret
  { p: PRODUCTS[4], dup: false }, // grail
  { p: PRODUCTS[3], dup: true },
]

const ORDERS = [
  { id: 'LB-24817', date: '28.06', status: 'delivering', total: [449000, 19500] },
  { id: 'LB-24790', date: '21.06', status: 'received', total: [1290000, 56000] },
  { id: 'LB-24688', date: '09.06', status: 'received', total: [299000, 13000] },
]

export default function Account() {
  const [tab, setTab] = useState('collection')
  const [section, setSection] = useState('overview')
  const t = useT()
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const format = useCurrencyStore((s) => s.format)
  const name = useProfileStore((s) => s.name)
  const username = useProfileStore((s) => s.username)
  const logout = useAuthStore((s) => s.logout)

  const content = (
    <>
      {/* Profile header */}
      <div className="relative flex flex-col items-center text-center" style={{ padding: '24px 0 12px' }}>
        <div className="absolute" style={{ top: 0, width: 240, height: 160, background: 'radial-gradient(circle, rgba(124,92,255,.35), transparent 65%)' }} />
        {isMobile && (
          <button onClick={() => navigate('/settings')} className="absolute active:scale-90" style={{ top: 8, right: 4, color: 'var(--ink3)' }} aria-label={t('account.settings')}><GearIcon size={22} /></button>
        )}
        <div className="relative flex items-center justify-center font-display" style={{ width: 84, height: 84, borderRadius: 999, background: 'linear-gradient(135deg,#7C5CFF,#38E1FF)', color: '#fff', fontSize: 34, fontWeight: 900 }}>{avatarLetter(name)}</div>
        <div className="font-display" style={{ fontSize: 20, fontWeight: 800, marginTop: 12, color: 'var(--ink)' }}>{name}</div>
        <div className="font-mono" style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>@{username} · {t('account.level')}</div>

        <div className="flex gap-3" style={{ marginTop: 18, width: '100%', maxWidth: 400 }}>
          <Stat n="12" l={t('account.stat_figures')} />
          <Stat n="2" l={t('account.stat_secrets')} />
          <Stat n="7" l={t('account.stat_drops')} />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6" style={{ borderBottom: '1px solid var(--line)', marginTop: 18 }}>
        <Tab active={tab === 'collection'} onClick={() => setTab('collection')}>{t('account.tab_collection')}</Tab>
        <Tab active={tab === 'orders'} onClick={() => setTab('orders')}>{t('account.tab_orders')}</Tab>
      </div>

      {tab === 'collection' ? (
        <>
          {/* Series completion */}
          <div style={{ marginTop: 20 }}>
            <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
              <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{t('account.series_progress')}</span>
              <span className="font-mono" style={{ color: 'var(--ink3)', fontSize: 13 }}>{t('account.figures_of', { have: 5, total: 8 })}</span>
            </div>
            <div style={{ height: 10, borderRadius: 999, background: 'var(--line)', overflow: 'hidden' }}>
              <div style={{ width: '62.5%', height: '100%', background: 'linear-gradient(90deg,#7C5CFF,#38E1FF)' }} />
            </div>
          </div>

          {/* Collection grid */}
          <div className="grid grid-cols-3 gap-2" style={{ marginTop: 20 }}>
            {OWNED.map(({ p, dup }, i) => {
              const special = p.rarity === 'secret' || p.rarity === 'grail'
              return (
                <div key={i} className="relative flex flex-col items-center" style={{ background: 'var(--panel)', borderRadius: 14, padding: 12, border: `1px solid ${special ? RARITY[p.rarity].color : 'var(--line)'}`, opacity: dup ? 0.4 : 1 }}>
                  {dup && (
                    <span className="absolute font-mono" style={{ top: 8, right: 8, fontSize: 10, background: 'var(--inset)', color: 'var(--ink2)', borderRadius: 6, padding: '2px 5px' }}>×2</span>
                  )}
                  <ToyFigure src={p.img} alt={p.name} style={{ height: 64 }} />
                  <div style={{ fontSize: 10, fontWeight: 700, marginTop: 6, color: 'var(--ink)' }}>{p.name}</div>
                  <RarityBadge rarity={p.rarity} style={{ marginTop: 4 }} />
                </div>
              )
            })}
            {/* find more cell */}
            <div className="flex flex-col items-center justify-center" style={{ borderRadius: 14, padding: 12, border: '1px dashed var(--line)', color: 'var(--ink3)' }}>
              <PlusIcon size={22} />
              <div style={{ fontSize: 10, marginTop: 6, textAlign: 'center' }}>{t('account.find_in_drop')}</div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-2" style={{ marginTop: 20 }}>
          {ORDERS.map((o) => (
            <div key={o.id} className="flex items-center justify-between" style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 14, padding: '14px 16px' }}>
              <div>
                <div className="font-mono" style={{ fontWeight: 700, color: 'var(--ink)' }}>{o.id}</div>
                <div style={{ color: 'var(--ink3)', fontSize: 12, marginTop: 2 }}>{o.date}</div>
              </div>
              <div className="flex items-center gap-3">
                <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 999, color: o.status === 'received' ? 'var(--green)' : 'var(--cyan)', background: o.status === 'received' ? 'rgba(63,208,138,.16)' : 'rgba(56,225,255,.16)' }}>{t(`account.status_${o.status === 'received' ? 'received' : 'delivering'}`)}</span>
                <span className="font-mono" style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 14 }}>{format(o.total[0], o.total[1])}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )

  // Mobile: single column (settings live on the separate /settings page,
  // reached via the gear above).
  if (isMobile) {
    return (
      <div className="mx-auto" style={{ maxWidth: 620, padding: '8px 16px 40px' }}>
        {content}
      </div>
    )
  }

  // Web: left menu drives the main pane. Overview shows the account content;
  // the other items open their settings section. Logout is an action.
  const MENU = [
    { key: 'overview', label: t('account.overview'), Icon: GridIcon },
    { key: 'profile', label: t('settings.profile'), Icon: UserIcon },
    { key: 'appearance', label: t('settings.appearance'), Icon: SunIcon },
    { key: 'location', label: t('settings.default_location'), Icon: PinIcon },
    { key: 'notifications', label: t('settings.notifications'), Icon: BellIcon },
  ]

  const PANES = {
    overview: content,
    profile: <ProfileSection />,
    appearance: <AppearanceSection />,
    location: <DefaultLocationSection />,
    notifications: <NotificationsSection />,
  }

  return (
    <div className="mx-auto" style={{ maxWidth: 1080, padding: '24px 24px 60px' }}>
      <div className="grid" style={{ gridTemplateColumns: '260px minmax(0, 1fr)', gap: 32, alignItems: 'start' }}>
        <aside className="flex flex-col gap-1" style={{ position: 'sticky', top: 94 }}>
          {MENU.map(({ key, label, Icon }) => {
            const active = section === key
            return (
              <button
                key={key}
                onClick={() => setSection(key)}
                aria-current={active ? 'page' : undefined}
                className="flex items-center gap-3 text-left transition-colors hover:bg-[var(--inset)]"
                style={{
                  padding: '11px 14px',
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 600,
                  color: active ? 'var(--ink)' : 'var(--ink2)',
                  background: active ? 'var(--panel)' : 'transparent',
                  border: `1px solid ${active ? 'var(--line)' : 'transparent'}`,
                }}
              >
                <Icon size={19} />
                {label}
              </button>
            )
          })}

          <div style={{ height: 1, background: 'var(--line)', margin: '8px 6px' }} />

          <button
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="flex items-center gap-3 text-left transition-colors hover:bg-[var(--inset)]"
            style={{ padding: '11px 14px', borderRadius: 12, fontSize: 15, fontWeight: 600, color: 'var(--pink)' }}
          >
            <LogoutIcon size={19} />
            {t('settings.logout')}
          </button>
        </aside>

        <div>{PANES[section]}</div>
      </div>
    </div>
  )
}

function Stat({ n, l }) {
  return (
    <div className="flex-1 text-center" style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 14, padding: '12px 6px' }}>
      <div className="font-display" style={{ fontSize: 28, fontWeight: 900, color: 'var(--accent)' }}>{n}</div>
      <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{l}</div>
    </div>
  )
}

function Tab({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{ padding: '10px 0', fontWeight: 700, fontSize: 15, color: active ? 'var(--accent)' : 'var(--ink3)', borderBottom: `2px solid ${active ? 'var(--accent)' : 'transparent'}`, marginBottom: -1 }}
    >
      {children}
    </button>
  )
}
