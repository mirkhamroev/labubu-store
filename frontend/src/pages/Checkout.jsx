import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LOCATIONS, CITIES } from '../data/locations'
import { useCartStore } from '../store/cartStore'
import { useCurrencyStore } from '../store/currencyStore'
import { useSettingsStore } from '../store/settingsStore'
import { DELIVERY_FEE, MOBILE_NAV_CLEARANCE } from '../lib/constants'
import { useIsMobile } from '../hooks/useIsMobile'
import api from '../lib/api'
import Button from '../components/ui/Button'
import { StoreIcon, LockerIcon, PinIcon, SearchIcon } from '../components/ui/Icons'
import { useT } from '../i18n'

const PAYMENTS = [
  { id: 'payme', label: 'Payme', color: '#19D2C0' },
  { id: 'click', label: 'Click', color: '#0098EB' },
  { id: 'kaspi', label: 'Kaspi Pay', color: '#F14635' },
]

function firstMatch(mode, city) {
  return LOCATIONS.find((l) => l.type === mode && l.city === city) || null
}

// Stylized SVG street grid — a brand map, not a real maps SDK.
function MapGrid() {
  return (
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
      <defs>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="var(--line)" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#grid)" />
      {/* blocks */}
      <rect x="8" y="10" width="26" height="20" rx="2" fill="var(--accent)" opacity="0.06" />
      <rect x="60" y="14" width="30" height="24" rx="2" fill="var(--cyan)" opacity="0.06" />
      <rect x="14" y="60" width="30" height="26" rx="2" fill="var(--accent)" opacity="0.06" />
      <rect x="58" y="58" width="28" height="30" rx="2" fill="var(--accent)" opacity="0.05" />
      {/* diagonal main road */}
      <path d="M-5 80 L105 20" stroke="var(--accent)" strokeWidth="3" opacity="0.25" />
      <path d="M20 -5 L80 105" stroke="var(--cyan)" strokeWidth="2" opacity="0.15" />
    </svg>
  )
}

export default function Checkout() {
  const navigate = useNavigate()
  const t = useT()
  const isMobile = useIsMobile()
  const currency = useCurrencyStore((s) => s.currency)
  const format = useCurrencyStore((s) => s.format)
  const items = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clear)
  const subtotal = useCartStore((s) => s.total(currency))

  // Seed the checkout from the user's saved default location (Settings).
  const defaults = useSettingsStore.getState()
  const [state, setState] = useState(() => {
    const mode = defaults.defaultFulfillment
    const city = defaults.defaultCity
    const valid = LOCATIONS.find(
      (l) => l.id === defaults.defaultLocationId && l.type === mode && l.city === city,
    )
    const pointId = valid ? valid.id : firstMatch(mode, city)?.id ?? null
    return { mode, city, pointId, pin: null }
  })
  const [payment, setPayment] = useState('payme')
  const mapRef = useRef(null)

  const points = useMemo(
    () => LOCATIONS.filter((l) => l.type === state.mode && l.city === state.city),
    [state.mode, state.city],
  )
  const selected = LOCATIONS.find((l) => l.id === state.pointId) || null

  const setMode = (mode) => {
    const first = firstMatch(mode, state.city)
    setState((s) => ({ ...s, mode, pointId: first?.id ?? null, pin: null }))
  }
  const setCity = (city) => {
    const first = firstMatch(state.mode, city)
    setState((s) => ({ ...s, city, pointId: first?.id ?? null, pin: null }))
  }
  const selectPoint = (id) => setState((s) => ({ ...s, pointId: id, pin: null }))

  const dropPin = (e) => {
    const rect = mapRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setState((s) => ({ ...s, pin: { x, y }, pointId: null }))
  }
  const myLocation = () => setState((s) => ({ ...s, pin: { x: 50, y: 52 }, pointId: null }))

  const deliveryVal = currency === 'UZS' ? DELIVERY_FEE.uzs : DELIVERY_FEE.kzt
  const total = subtotal + (items.length ? deliveryVal : 0)
  const payLabel = PAYMENTS.find((p) => p.id === payment)?.label

  // Sync the cart to the backend as an order on checkout, then clear it. Best
  // effort: if the user isn't authenticated or the backend is down, the demo
  // flow still proceeds to the confirmation screen.
  const pay = async () => {
    try {
      await api.post('/orders/', {
        currency,
        fulfillment_method: state.mode === 'branch' ? 'pickup' : 'delivery',
        pickup_location: selected ? `${selected.name} · ${selected.addr}` : '',
        delivery_address: state.pin ? `Своя метка (${Math.round(state.pin.x)},${Math.round(state.pin.y)})` : '',
      })
    } catch {
      /* ignore — cart stays the source of truth for the demo */
    }
    clearCart()
    navigate('/account')
  }

  return (
    <div className="mx-auto" style={{ maxWidth: 560, padding: '16px 16px', paddingBottom: isMobile ? MOBILE_NAV_CLEARANCE + 96 : 120 }}>
      <h1 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', marginBottom: 16 }}>{t('checkout.title')}</h1>

      {/* 1 · Fulfillment mode */}
      <Section title={t('checkout.where')}>
        <div className="grid grid-cols-2 gap-2">
          <ModeTab active={state.mode === 'postamat'} onClick={() => setMode('postamat')} icon={<LockerIcon size={20} />} title={t('checkout.postamat')} sub={t('checkout.postamat_sub')} />
          <ModeTab active={state.mode === 'branch'} onClick={() => setMode('branch')} icon={<StoreIcon size={20} />} title={t('checkout.pickup')} sub={t('common.free')} />
        </div>
      </Section>

      {/* 2 · City */}
      <Section title={t('checkout.city')}>
        <div className="flex items-center gap-2" style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 12, padding: '10px 12px', marginBottom: 10 }}>
          <SearchIcon size={16} style={{ color: 'var(--ink3)' }} />
          <span style={{ color: 'var(--ink)', fontSize: 14 }}>{t('checkout.city_label', { city: state.city })}</span>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className="shrink-0"
              style={{ fontSize: 13, padding: '7px 14px', borderRadius: 999, whiteSpace: 'nowrap', color: state.city === c ? '#fff' : 'var(--ink2)', background: state.city === c ? 'var(--accent)' : 'transparent', border: `1px solid ${state.city === c ? 'transparent' : 'var(--line)'}` }}
            >
              {c}
            </button>
          ))}
        </div>
      </Section>

      {/* 3 · Map */}
      <Section title={t('checkout.on_map')}>
        <div
          ref={mapRef}
          onClick={dropPin}
          className="relative overflow-hidden"
          style={{ height: 212, background: 'var(--inset)', borderRadius: 16, cursor: 'crosshair', border: '1px solid var(--line)' }}
        >
          <MapGrid />
          {points.map((p) => {
            const active = state.pointId === p.id
            return (
              <button
                key={p.id}
                onClick={(e) => { e.stopPropagation(); selectPoint(p.id) }}
                className="absolute flex items-center justify-center"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  transform: 'translate(-50%,-50%)',
                  width: active ? 34 : 24,
                  height: active ? 34 : 24,
                  borderRadius: 999,
                  background: 'var(--accent)',
                  color: '#fff',
                  boxShadow: active ? '0 0 0 5px rgba(124,92,255,.28)' : 'none',
                  transition: 'all .15s ease',
                }}
                aria-label={p.name}
              >
                {p.type === 'branch' ? <StoreIcon size={active ? 16 : 13} /> : <LockerIcon size={active ? 16 : 13} />}
              </button>
            )
          })}
          {state.pin && (
            <span
              className="absolute"
              style={{ left: `${state.pin.x}%`, top: `${state.pin.y}%`, transform: 'translate(-50%,-100%)', color: 'var(--pink)' }}
            >
              <PinIcon size={30} fill="var(--pink)" stroke="#fff" />
            </span>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); myLocation() }}
            className="absolute font-mono"
            style={{ right: 10, bottom: 10, background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: 11, padding: '6px 10px', borderRadius: 10 }}
          >
            {t('checkout.my_location')}
          </button>
        </div>
        <div style={{ color: 'var(--ink3)', fontSize: 12, marginTop: 8 }}>{t('checkout.map_hint')}</div>
      </Section>

      {/* 4 · Selected summary */}
      <div style={{ border: '1.5px solid var(--accent)', borderRadius: 14, padding: 14, marginBottom: 20 }}>
        {state.pin ? (
          <div style={{ fontWeight: 700, color: 'var(--ink)' }}>{t('checkout.own_address')}</div>
        ) : selected ? (
          <>
            <div style={{ fontWeight: 700, color: 'var(--ink)' }}>{selected.name}</div>
            <div style={{ color: 'var(--ink2)', fontSize: 13, marginTop: 2 }}>{selected.addr}</div>
            <div className="font-mono" style={{ color: 'var(--green)', fontSize: 13, marginTop: 6 }}>{selected.hours}</div>
          </>
        ) : (
          <div style={{ color: 'var(--ink3)' }}>{t('checkout.pick_point')}</div>
        )}
      </div>

      {/* 5 · Nearby list */}
      <Section title={t('checkout.nearby')}>
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          {points.map((p) => {
            const active = state.pointId === p.id
            return (
              <button
                key={p.id}
                onClick={() => selectPoint(p.id)}
                className="shrink-0 text-left"
                style={{ width: 200, background: 'var(--panel)', border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`, borderRadius: 14, padding: 12 }}
              >
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--ink)' }}>{p.name}</div>
                <div style={{ color: 'var(--ink3)', fontSize: 12, marginTop: 2 }}>{p.addr}</div>
                <div className="font-mono" style={{ color: 'var(--green)', fontSize: 12, marginTop: 6 }}>{p.hours}</div>
              </button>
            )
          })}
        </div>
      </Section>

      {/* 6 · Payment */}
      <Section title={t('checkout.payment')}>
        <div className="flex flex-col gap-2">
          {PAYMENTS.map((p) => {
            const active = payment === p.id
            return (
              <button
                key={p.id}
                onClick={() => setPayment(p.id)}
                className="flex items-center gap-3"
                style={{ background: 'var(--panel)', border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`, borderRadius: 12, padding: '12px 14px' }}
              >
                <span style={{ width: 20, height: 20, borderRadius: 999, border: `2px solid ${active ? 'var(--accent)' : 'var(--ink3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {active && <span style={{ width: 10, height: 10, borderRadius: 999, background: 'var(--accent)' }} />}
                </span>
                <span style={{ width: 26, height: 26, borderRadius: 7, background: p.color }} />
                <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{p.label}</span>
              </button>
            )
          })}
        </div>
      </Section>

      {/* Sticky pay — floats above the pill nav on mobile, flush on desktop. */}
      <div
        className="fixed left-1/2 -translate-x-1/2"
        style={{
          bottom: isMobile ? MOBILE_NAV_CLEARANCE : 0,
          width: isMobile ? 'calc(100% - 24px)' : '100%',
          maxWidth: 560,
          zIndex: 40,
          background: 'var(--panel2)',
          borderRadius: isMobile ? 18 : 0,
          border: '1px solid var(--line)',
          boxShadow: '0 -12px 30px -14px rgba(0,0,0,.6)',
          padding: 16,
        }}
      >
        <Button className="w-full" onClick={pay}>
          {t('checkout.pay_with', { provider: payLabel })} · {format(total, total)}
        </Button>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--ink3)', marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  )
}

function ModeTab({ active, onClick, icon, title, sub }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2"
      style={{
        padding: '14px',
        borderRadius: 14,
        background: active ? 'rgba(124,92,255,.12)' : 'var(--panel)',
        border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
        color: 'var(--ink)',
      }}
    >
      <span style={{ color: active ? 'var(--accent)' : 'var(--ink2)' }}>{icon}</span>
      <span className="text-left">
        <span style={{ display: 'block', fontWeight: 700, fontSize: 14 }}>{title}</span>
        <span style={{ display: 'block', fontSize: 11, color: 'var(--ink3)' }}>{sub}</span>
      </span>
    </button>
  )
}
