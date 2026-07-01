import { useNavigate } from 'react-router-dom'
import { useIsMobile } from '../hooks/useIsMobile'
import { PRODUCTS, SERIES } from '../data/products'
import { DROP_TARGET, MYSTERY_BOX_PRICE } from '../lib/constants'
import { useCurrencyStore } from '../store/currencyStore'
import CurrencyToggle from '../components/ui/CurrencyToggle'
import LanguageSwitcher from '../components/ui/LanguageSwitcher'
import CountdownTimer from '../components/ui/CountdownTimer'
import ProductCard from '../components/ui/ProductCard'
import ToyFigure from '../components/ui/ToyFigure'
import Button from '../components/ui/Button'
import MysteryBox from '../components/ui/MysteryBox'
import { RARITY } from '../data/products'
import { InstagramIcon, TelegramIcon, StarIcon } from '../components/ui/Icons'
import { useT } from '../i18n'

const HATCH =
  'repeating-linear-gradient(45deg, rgba(255,255,255,.05) 0 2px, transparent 2px 12px)'

const TREND = [
  { p: PRODUCTS[0], trend: '+212%' },
  { p: PRODUCTS[4], trend: '+188%' },
  { p: PRODUCTS[3], trend: '+141%' },
  { p: PRODUCTS[6], trend: '+96%' },
]

function DropPill() {
  const t = useT()
  return (
    <span
      className="inline-flex items-center gap-2 font-mono"
      style={{ background: 'rgba(255,200,61,.14)', color: 'var(--gold)', fontSize: 11, fontWeight: 700, padding: '5px 11px', borderRadius: 999, letterSpacing: '.08em' }}
    >
      <span className="anim-pulse-dot" style={{ width: 7, height: 7, borderRadius: 999, background: 'var(--gold)' }} />
      {t('home.soon')} · DROP 08
    </span>
  )
}

function TrendRow({ rank, p, trend }) {
  const format = useCurrencyStore((s) => s.format)
  const navigate = useNavigate()
  return (
    <div onClick={() => navigate(`/product/${p.id}`)} className="flex items-center gap-3 cursor-pointer" style={{ padding: '10px 0' }}>
      <span className="font-display" style={{ fontSize: 30, fontWeight: 900, color: 'var(--accent)', width: 34, textAlign: 'center' }}>{rank}</span>
      <ToyFigure src={p.img} alt={p.name} style={{ height: 48, width: 48 }} />
      <div className="flex-1 min-w-0">
        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>{p.name}</div>
        <div style={{ color: 'var(--ink3)', fontSize: 12 }}>{p.series}</div>
      </div>
      <div className="text-right">
        <div className="font-mono" style={{ fontSize: 13, color: '#A78BFA', fontWeight: 700 }}>{format(p.uzs, p.kzt)}</div>
        <div className="font-mono" style={{ fontSize: 12, color: 'var(--green)' }}>{trend}</div>
      </div>
    </div>
  )
}

function PopularCard({ p, sold }) {
  const format = useCurrencyStore((s) => s.format)
  const navigate = useNavigate()
  const t = useT()
  return (
    <div onClick={() => navigate(`/product/${p.id}`)} className="cursor-pointer" style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 16, padding: 12 }}>
      <div className="flex items-center justify-center" style={{ height: 84 }}>
        <ToyFigure src={p.img} alt={p.name} style={{ height: '100%' }} />
      </div>
      <div style={{ fontWeight: 700, fontSize: 13, marginTop: 6, color: 'var(--ink)' }}>{p.name}</div>
      <div className="flex items-center justify-between" style={{ marginTop: 4 }}>
        <span className="font-mono" style={{ fontSize: 12, color: '#A78BFA' }}>{format(p.uzs, p.kzt)}</span>
      </div>
      <div className="flex items-center gap-1" style={{ marginTop: 4, color: 'var(--ink3)', fontSize: 11 }}>
        <StarIcon size={12} style={{ color: 'var(--gold)' }} /> 4.8 · {sold} {t('common.sold')}
      </div>
    </div>
  )
}

function SeriesChips() {
  const navigate = useNavigate()
  const colors = ['#7C5CFF', '#38E1FF', '#FFC83D', '#FF4D8D', '#3FD08A']
  return (
    <div className="flex gap-2.5 overflow-x-auto no-scrollbar" style={{ paddingBottom: 4 }}>
      {SERIES.map((s, i) => (
        <button
          key={s}
          onClick={() => navigate('/catalog')}
          className="shrink-0 flex flex-col items-center justify-center"
          style={{ width: 96, height: 72, borderRadius: 16, background: `${colors[i]}1f`, border: `1px solid ${colors[i]}44` }}
        >
          <span style={{ width: 26, height: 26, borderRadius: 999, background: colors[i], marginBottom: 6 }} />
          <span style={{ fontSize: 11, color: 'var(--ink)', fontWeight: 600, textAlign: 'center', lineHeight: 1.1, padding: '0 4px' }}>{s}</span>
        </button>
      ))}
    </div>
  )
}

function TrustBlock() {
  const t = useT()
  const stats = [
    ['2 400+', t('home.stat_toys')],
    ['18 000+', t('home.stat_orders')],
    ['12', t('home.stat_drops')],
  ]
  return (
    <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 20, padding: 20 }}>
      <div className="font-display" style={{ fontWeight: 800, fontSize: 18, color: 'var(--ink)' }}>{t('home.about_title')}</div>
      <p style={{ color: 'var(--ink2)', fontSize: 13, marginTop: 6 }}>
        {t('home.about_text')}
      </p>
      <div className="flex" style={{ marginTop: 16, gap: 12 }}>
        {stats.map(([n, l]) => (
          <div key={l} className="flex-1 text-center">
            <div className="font-display" style={{ fontSize: 22, fontWeight: 900, color: 'var(--accent)' }}>{n}</div>
            <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{l}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-3" style={{ marginTop: 16 }}>
        <Button variant="ghost" className="flex-1" style={{ padding: '11px' }}><InstagramIcon size={18} /> Instagram</Button>
        <Button variant="dark" className="flex-1" style={{ padding: '11px' }}><TelegramIcon size={18} /> Telegram</Button>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Mobile                                                                     */
/* -------------------------------------------------------------------------- */
function MobileHome() {
  const navigate = useNavigate()
  const t = useT()
  return (
    <div style={{ padding: '4px 16px 20px' }}>
      {/* Top row */}
      <div className="flex items-center justify-between" style={{ padding: '8px 0 16px' }}>
        <span className="font-display" style={{ fontWeight: 900, fontSize: 24, color: 'var(--ink)' }}>LABUBO</span>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <CurrencyToggle />
          <button
            onClick={() => navigate('/account')}
            aria-label="Профиль"
            style={{ width: 38, height: 38, borderRadius: 999, background: 'linear-gradient(135deg,#7C5CFF,#38E1FF)' }}
          />
        </div>
      </div>

      {/* Hero — flex column so the title, figure, and countdown never overlap. */}
      <div
        className="relative overflow-hidden"
        style={{ height: 430, borderRadius: 26, border: '1px solid rgba(124,92,255,.5)', background: 'radial-gradient(120% 90% at 30% 0%, #2a1a5e, #120a26 70%)', padding: 20 }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: HATCH, opacity: 0.6 }} />
        <div className="relative flex flex-col h-full">
          <div>
            <DropPill />
            <div style={{ color: 'var(--ink3)', fontSize: 12, marginTop: 12 }}>{t('common.series')} · Кибер-Звери</div>
            <div className="font-display" style={{ fontSize: 44, fontWeight: 900, color: '#fff', lineHeight: 0.95 }}>ZUKO</div>
            <div className="font-display" style={{ fontSize: 44, fontWeight: 900, color: 'var(--gold)', lineHeight: 0.95 }}>PROTO</div>
          </div>
          <div className="flex-1 flex items-center justify-center min-h-0" style={{ padding: '10px 0' }}>
            <ToyFigure src={PRODUCTS[0].img} alt="ZUKO" className="anim-float" style={{ maxHeight: '100%' }} />
          </div>
          <CountdownTimer targetDate={DROP_TARGET} />
        </div>
      </div>

      <Button className="w-full" style={{ marginTop: 14 }} onClick={() => navigate('/catalog')}>{t('home.remind')}</Button>

      {/* Хиты дропов rail */}
      <SectionTitle title={t('home.hits')} onMore={() => navigate('/catalog')} />
      <div className="flex gap-3 overflow-x-auto no-scrollbar" style={{ paddingBottom: 4 }}>
        {PRODUCTS.map((p) => (
          <div key={p.id} className="shrink-0" style={{ width: 150 }}>
            <ProductCard product={p} figureHeight={110} />
          </div>
        ))}
      </div>

      {/* Категории */}
      <SectionTitle title={t('home.categories')} />
      <SeriesChips />

      {/* В тренде */}
      <SectionTitle title={t('home.trending')} />
      <div>
        {TREND.map((t, i) => (
          <TrendRow key={t.p.id} rank={i + 1} p={t.p} trend={t.trend} />
        ))}
      </div>

      {/* Часто покупают */}
      <SectionTitle title={t('home.often')} />
      <div className="grid grid-cols-2 gap-3">
        <PopularCard p={PRODUCTS[2]} sold="1 240" />
        <PopularCard p={PRODUCTS[5]} sold="980" />
        <PopularCard p={PRODUCTS[7]} sold="742" />
        <PopularCard p={PRODUCTS[1]} sold="655" />
      </div>

      {/* О LABUBO */}
      <div style={{ marginTop: 24 }}>
        <TrustBlock />
      </div>
    </div>
  )
}

function SectionTitle({ title, onMore }) {
  const t = useT()
  return (
    <div className="flex items-center justify-between" style={{ margin: '22px 0 12px' }}>
      <h2 className="font-display" style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)' }}>{title}</h2>
      {onMore && (
        <button onClick={onMore} style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>{t('home.see_all')}</button>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Desktop                                                                    */
/* -------------------------------------------------------------------------- */
function DesktopHome() {
  const navigate = useNavigate()
  const t = useT()
  const colors = ['#7C5CFF', '#38E1FF', '#FFC83D', '#FF4D8D', '#3FD08A']
  return (
    <div style={{ paddingBottom: 40 }}>
      {/* Split hero */}
      <div className="grid items-center" style={{ gridTemplateColumns: '1fr 1fr', minHeight: 560, gap: 40 }}>
        <div>
          <DropPill />
          <div style={{ color: 'var(--ink3)', fontSize: 14, marginTop: 18 }}>{t('common.series')} · Кибер-Звери</div>
          <div className="font-display" style={{ fontSize: 82, fontWeight: 900, color: 'var(--ink)', lineHeight: 0.9 }}>ZUKO</div>
          <div className="font-display" style={{ fontSize: 82, fontWeight: 900, color: 'var(--gold)', lineHeight: 0.9 }}>PROTO</div>
          <p style={{ color: 'var(--ink2)', fontSize: 15, marginTop: 18, maxWidth: 420 }}>
            {t('home.hero_desc')}
          </p>
          <div style={{ marginTop: 24 }}>
            <CountdownTimer targetDate={DROP_TARGET} cellWidth={74} />
          </div>
          <div className="flex gap-3" style={{ marginTop: 24 }}>
            <Button onClick={() => navigate('/catalog')}>{t('home.remind_short')}</Button>
            <Button variant="outlined" onClick={() => navigate('/catalog')}>{t('home.view_catalog')}</Button>
          </div>
        </div>
        <div className="relative flex items-center justify-center" style={{ minHeight: 480 }}>
          <div className="absolute" style={{ width: 420, height: 420, borderRadius: 999, background: 'radial-gradient(circle, rgba(124,92,255,.35), transparent 65%)' }} />
          <div className="absolute anim-spin-slow" style={{ width: 460, height: 460, borderRadius: 999, background: 'conic-gradient(from 0deg, #7C5CFF, transparent 20%, #38E1FF, transparent 55%, #7C5CFF)', opacity: 0.25, mixBlendMode: 'screen' }} />
          <ToyFigure src={PRODUCTS[0].img} alt="ZUKO" className="anim-float relative" style={{ height: 360 }} />
          <div className="absolute font-mono" style={{ bottom: 0, color: 'var(--ink3)', fontSize: 13 }}>400% · 28 СМ · 1/500</div>
        </div>
      </div>

      {/* Категории */}
      <h2 className="font-display" style={{ fontSize: 24, fontWeight: 800, margin: '48px 0 18px', color: 'var(--ink)' }}>{t('home.categories')}</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }}>
        {SERIES.map((s, i) => (
          <button
            key={s}
            onClick={() => navigate('/catalog')}
            className="flex flex-col items-center justify-center"
            style={{ height: 150, borderRadius: 18, background: `linear-gradient(160deg, ${colors[i]}33, var(--panel))`, border: '1px solid var(--line)' }}
          >
            <span style={{ width: 40, height: 40, borderRadius: 999, background: colors[i], marginBottom: 10 }} />
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{s}</span>
          </button>
        ))}
      </div>

      {/* Актуальные дропы */}
      <h2 className="font-display" style={{ fontSize: 24, fontWeight: 800, margin: '48px 0 18px', color: 'var(--ink)' }}>{t('home.active_drops')}</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* В тренде + Часто покупают */}
      <div className="grid" style={{ gridTemplateColumns: '3fr 2fr', gap: 32, marginTop: 48 }}>
        <div>
          <h2 className="font-display" style={{ fontSize: 24, fontWeight: 800, marginBottom: 12, color: 'var(--ink)' }}>{t('home.trending')}</h2>
          {TREND.map((tr, i) => (
            <TrendRow key={tr.p.id} rank={i + 1} p={tr.p} trend={tr.trend} />
          ))}
        </div>
        <div>
          <h2 className="font-display" style={{ fontSize: 24, fontWeight: 800, marginBottom: 12, color: 'var(--ink)' }}>{t('home.often')}</h2>
          <div className="grid grid-cols-2 gap-4">
            <PopularCard p={PRODUCTS[2]} sold="1 240" />
            <PopularCard p={PRODUCTS[5]} sold="980" />
            <PopularCard p={PRODUCTS[7]} sold="742" />
            <PopularCard p={PRODUCTS[1]} sold="655" />
          </div>
        </div>
      </div>

      {/* Mystery band */}
      <div style={{ marginTop: 56 }}>
        <div className="grid items-center" style={{ gridTemplateColumns: '1fr 1fr', gap: 40, borderRadius: 28, background: 'linear-gradient(135deg, #1a0f3c, #0e0a1e)', padding: '56px 48px' }}>
          <div>
            <div className="font-display" style={{ fontSize: 40, fontWeight: 900, color: '#fff' }}>{t('home.mystery_title')}</div>
            <p style={{ color: 'var(--ink2)', fontSize: 15, marginTop: 12, maxWidth: 380 }}>
              {t('home.mystery_text')}
            </p>
            <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>
              {['rare', 'epic', 'secret', 'grail'].map((r) => (
                <span key={r} className="font-mono" style={{ fontSize: 11, color: RARITY[r].color, border: `1px solid ${RARITY[r].color}55`, borderRadius: 999, padding: '4px 10px' }}>
                  {t(`rarity.${r}`)}
                </span>
              ))}
            </div>
          </div>
          <MysteryBox />
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const isMobile = useIsMobile()
  return isMobile ? <MobileHome /> : <DesktopHome />
}
