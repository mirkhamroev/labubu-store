import { NavLink, useNavigate } from 'react-router-dom'
import CurrencyToggle from '../ui/CurrencyToggle'
import ThemeToggle from '../ui/ThemeToggle'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import { SearchIcon, UserIcon, CartIcon, TelegramIcon, InstagramIcon } from '../ui/Icons'
import { useCartStore } from '../../store/cartStore'
import { useT } from '../../i18n'

// One destination per item: Series lives inside Catalog as a filter, so it's
// not a separate tab; Drops are surfaced on Home.
const NAV = [
  { to: '/catalog', key: 'nav.catalog' },
  { to: '/mystery', key: 'nav.mystery', accent: true },
  { to: '/about', key: 'nav.about' },
]

function TopNav() {
  const navigate = useNavigate()
  const t = useT()
  const count = useCartStore((s) => s.count())
  return (
    <header
      className="sticky top-0 z-50"
      style={{
        height: 70,
        background: 'var(--bar)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="mx-auto h-full flex items-center justify-between" style={{ maxWidth: 1200, padding: '0 24px' }}>
        <button onClick={() => navigate('/')} className="font-display transition-opacity hover:opacity-70" style={{ fontWeight: 900, fontSize: 22, color: 'var(--ink)' }}>
          LABUBO
        </button>
        <nav className="flex items-center" style={{ gap: 26 }}>
          {NAV.map((n, i) => (
            <NavLink
              key={i}
              to={n.to}
              className="font-body transition-opacity hover:opacity-70"
              style={({ isActive }) => ({ fontSize: 15, fontWeight: n.accent ? 700 : 500, color: n.accent ? 'var(--accent)' : isActive ? 'var(--ink)' : 'var(--ink2)', paddingBottom: 4, borderBottom: `2px solid ${isActive ? 'var(--accent)' : 'transparent'}` })}
            >
              {t(n.key)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center" style={{ gap: 14 }}>
          <button className="transition-opacity hover:opacity-70" style={{ color: 'var(--ink2)' }} aria-label={t('a11y.search')}><SearchIcon size={20} /></button>
          <LanguageSwitcher />
          <CurrencyToggle />
          <ThemeToggle />
          <button onClick={() => navigate('/account')} className="transition-opacity hover:opacity-70" style={{ color: 'var(--ink2)' }} aria-label={t('a11y.profile')}><UserIcon size={20} /></button>
          <button onClick={() => navigate('/cart')} className="relative transition-opacity hover:opacity-70" style={{ color: 'var(--ink)' }} aria-label={t('a11y.cart')}>
            <CartIcon size={22} />
            {count > 0 && (
              <span
                className="absolute font-mono flex items-center justify-center"
                style={{ top: -8, right: -10, width: 18, height: 18, borderRadius: 999, background: 'var(--accent)', color: '#fff', fontSize: 10, fontWeight: 700 }}
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const navigate = useNavigate()
  const t = useT()
  const linkStyle = { color: 'var(--ink2)', fontSize: 14, display: 'block', marginBottom: 10 }
  const pay = [
    { label: 'PAYME', color: '#19D2C0' },
    { label: 'Click', color: '#0098EB' },
    { label: 'Kaspi Pay', color: '#F14635' },
  ]
  return (
    <footer style={{ background: 'var(--panel2)', borderTop: '1px solid var(--line)', padding: '60px 0 32px' }}>
      <div className="mx-auto" style={{ maxWidth: 1200, padding: '0 24px' }}>
        <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 32 }}>
          <div>
            <div className="font-display" style={{ fontWeight: 900, fontSize: 24, color: 'var(--ink)' }}>LABUBO</div>
            <p style={{ color: 'var(--ink3)', fontSize: 14, marginTop: 10, maxWidth: 260 }}>
              {t('footer.tagline')}
            </p>
            <div className="flex gap-3" style={{ marginTop: 16 }}>
              <button aria-label="Instagram" className="flex items-center justify-center transition-opacity hover:opacity-70" style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--inset)', color: 'var(--ink)' }}><InstagramIcon size={20} /></button>
              <button aria-label="Telegram" className="flex items-center justify-center transition-opacity hover:opacity-70" style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--inset)', color: '#38B0E3' }}><TelegramIcon size={20} /></button>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 16, color: 'var(--ink)' }}>{t('footer.shop')}</div>
            <a className="cursor-pointer transition-opacity hover:opacity-70" style={linkStyle} onClick={() => navigate('/catalog')}>{t('nav.catalog')}</a>
            <a className="cursor-pointer transition-opacity hover:opacity-70" style={linkStyle} onClick={() => navigate('/catalog')}>{t('nav.drops')}</a>
            <a className="cursor-pointer transition-opacity hover:opacity-70" style={linkStyle} onClick={() => navigate('/mystery')}>{t('nav.mystery')}</a>
            <a className="cursor-pointer transition-opacity hover:opacity-70" style={linkStyle} onClick={() => navigate('/catalog')}>{t('nav.series')}</a>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 16, color: 'var(--ink)' }}>{t('footer.help')}</div>
            <a style={linkStyle}>{t('footer.delivery')}</a>
            <a style={linkStyle}>{t('footer.payment')}</a>
            <a style={linkStyle}>{t('footer.returns')}</a>
            <a style={linkStyle}>{t('footer.faq')}</a>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 16, color: 'var(--ink)' }}>{t('footer.payment')}</div>
            {pay.map((p) => (
              <div key={p.label} className="flex items-center gap-2 font-mono" style={{ marginBottom: 10, fontSize: 13, color: 'var(--ink2)' }}>
                <span style={{ width: 8, height: 8, borderRadius: 999, background: p.color }} />
                {p.label}
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 32 }}>
          <LanguageSwitcher variant="row" />
        </div>
        <div className="flex items-center justify-between" style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--line)', color: 'var(--ink3)', fontSize: 13 }}>
          <span>© 2026 LABUBO · Ташкент · Алматы</span>
          <div className="flex gap-4">
            <a>{t('footer.privacy')}</a>
            <a>{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function DesktopLayout({ children }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--screen)',
        // Diagonal stripe texture behind every web page (matches LABUBO Web.html).
        // Painted as the container background so opaque surfaces (like the footer)
        // sit on top of it rather than showing it through.
        backgroundImage: 'repeating-linear-gradient(135deg, rgba(124,92,255,.04) 0 2px, transparent 2px 16px)',
      }}
    >
      <TopNav />
      <main className="mx-auto" style={{ maxWidth: 1200, padding: '0 24px', minHeight: '60vh' }}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
