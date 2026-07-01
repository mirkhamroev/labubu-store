import { useLocation, useNavigate } from 'react-router-dom'
import { HomeIcon, GridIcon, GiftIcon, CartIcon, UserIcon } from '../ui/Icons'
import { useCartStore } from '../../store/cartStore'
import { useT } from '../../i18n'
import { MOBILE_NAV, MOBILE_NAV_CLEARANCE } from '../../lib/constants'

const TABS = [
  { to: '/', key: 'nav.home', Icon: HomeIcon },
  { to: '/catalog', key: 'nav.catalog', Icon: GridIcon },
  { to: '/mystery', key: 'nav.mystery', Icon: GiftIcon, center: true },
  { to: '/cart', key: 'nav.cart', Icon: CartIcon },
  { to: '/account', key: 'nav.profile', Icon: UserIcon },
]

// Floating pill navigation. Fixed to the viewport (so it never scrolls),
// inset a little from the left/right/bottom edges, and layered above all
// content. The center Mystery tab pops up as a raised FAB.
function TabBar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const t = useT()
  const count = useCartStore((s) => s.count())

  return (
    <nav
      className="fixed flex items-center justify-around"
      style={{
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: `calc(${MOBILE_NAV.inset}px + env(safe-area-inset-bottom, 0px))`,
        width: `calc(100% - ${MOBILE_NAV.inset * 2}px)`,
        maxWidth: 440 - MOBILE_NAV.inset * 2,
        height: MOBILE_NAV.height,
        zIndex: 100,
        background: 'var(--bar)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '1px solid var(--line)',
        borderRadius: 999,
        boxShadow: '0 14px 36px -10px rgba(0,0,0,.55)',
        padding: '0 6px',
      }}
    >
      {TABS.map(({ to, key, Icon, center }) => {
        const active = pathname === to
        const label = t(key)
        if (center) {
          return (
            <button
              key={to}
              onClick={() => navigate(to)}
              className="flex flex-col items-center active:scale-95"
              style={{ marginTop: -30 }}
            >
              <span
                className="flex items-center justify-center"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 18,
                  background: 'linear-gradient(135deg,#7C5CFF,#5B3FE0)',
                  color: '#fff',
                  boxShadow: '0 12px 26px -8px rgba(124,92,255,.9)',
                }}
              >
                <Icon size={26} />
              </span>
              <span style={{ fontSize: 10, marginTop: 3, color: active ? 'var(--accent)' : '#6B6B7C' }}>
                {label}
              </span>
            </button>
          )
        }
        return (
          <button
            key={to}
            onClick={() => navigate(to)}
            className="flex flex-col items-center justify-center relative active:scale-95"
            style={{ color: active ? 'var(--accent)' : '#6B6B7C', width: 58 }}
          >
            <span className="relative">
              <Icon size={23} />
              {to === '/cart' && count > 0 && (
                <span
                  className="absolute font-mono flex items-center justify-center"
                  style={{
                    top: -6,
                    right: -10,
                    minWidth: 16,
                    height: 16,
                    padding: '0 4px',
                    borderRadius: 999,
                    background: 'var(--pink)',
                    color: '#fff',
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {count}
                </span>
              )}
            </span>
            <span style={{ fontSize: 10, marginTop: 3 }}>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export default function MobileLayout({ children }) {
  return (
    <div
      className="mx-auto"
      style={{ width: '100%', maxWidth: 440, minHeight: '100vh', background: 'var(--screen)' }}
    >
      {/* Content scrolls with the page; the nav is fixed. Bottom padding keeps
          the last content clear of the floating pill. Top pad clears the
          device's own status bar / notch. */}
      <div style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: MOBILE_NAV_CLEARANCE + 12 }}>
        {children}
      </div>
      <TabBar />
    </div>
  )
}
