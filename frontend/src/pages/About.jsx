import { useNavigate } from 'react-router-dom'
import { useT } from '../i18n'
import { PRODUCTS } from '../data/products'
import ToyFigure from '../components/ui/ToyFigure'
import Button from '../components/ui/Button'
import { InstagramIcon, TelegramIcon } from '../components/ui/Icons'

const STATS = [
  ['2 400+', 'home.stat_toys'],
  ['18 000+', 'home.stat_orders'],
  ['12', 'home.stat_drops'],
]

const PAYMENTS = [
  { label: 'PAYME', color: '#19D2C0' },
  { label: 'Click', color: '#0098EB' },
  { label: 'Kaspi Pay', color: '#F14635' },
]

export default function About() {
  const t = useT()
  const navigate = useNavigate()

  return (
    <div className="mx-auto" style={{ maxWidth: 900, padding: '20px 16px 48px' }}>
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ borderRadius: 24, border: '1px solid rgba(124,92,255,.4)', background: 'radial-gradient(120% 100% at 20% 0%, #2a1a5e, #120a26 70%)', padding: 28 }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="font-display" style={{ fontSize: 34, fontWeight: 900, color: '#fff' }}>{t('home.about_title')}</div>
            <p style={{ color: 'var(--ink2)', fontSize: 15, marginTop: 12, maxWidth: 460, lineHeight: 1.6 }}>
              {t('home.about_text')}
            </p>
            <p style={{ color: 'var(--ink3)', fontSize: 14, marginTop: 8 }}>{t('footer.tagline')}</p>
          </div>
          <ToyFigure src={PRODUCTS[0].img} alt="LABUBO" className="anim-float shrink-0" style={{ height: 150 }} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3" style={{ marginTop: 20 }}>
        {STATS.map(([n, key]) => (
          <div key={key} className="text-center" style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 18, padding: '20px 8px' }}>
            <div className="font-display" style={{ fontSize: 30, fontWeight: 900, color: 'var(--accent)' }}>{n}</div>
            <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4 }}>{t(key)}</div>
          </div>
        ))}
      </div>

      {/* Payments accepted */}
      <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 18, padding: 20, marginTop: 16 }}>
        <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: 12 }}>{t('footer.payment')}</div>
        <div className="flex flex-wrap gap-4">
          {PAYMENTS.map((p) => (
            <span key={p.label} className="flex items-center gap-2 font-mono" style={{ fontSize: 14, color: 'var(--ink2)' }}>
              <span style={{ width: 9, height: 9, borderRadius: 999, background: p.color }} />
              {p.label}
            </span>
          ))}
        </div>
      </div>

      {/* Contacts */}
      <div className="flex gap-3" style={{ marginTop: 16 }}>
        <Button variant="ghost" className="flex-1" style={{ padding: '13px' }}><InstagramIcon size={18} /> Instagram</Button>
        <Button variant="dark" className="flex-1" style={{ padding: '13px' }}><TelegramIcon size={18} /> Telegram</Button>
      </div>

      <Button className="w-full" style={{ marginTop: 16 }} onClick={() => navigate('/catalog')}>
        {t('home.view_catalog')} →
      </Button>
    </div>
  )
}
