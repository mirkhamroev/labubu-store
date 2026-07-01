import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useCurrencyStore } from '../store/currencyStore'
import { useIsMobile } from '../hooks/useIsMobile'
import ToyFigure from '../components/ui/ToyFigure'
import RarityBadge from '../components/ui/RarityBadge'
import Button from '../components/ui/Button'
import { TrashIcon, PlusIcon, MinusIcon, CloseIcon, CartIcon } from '../components/ui/Icons'
import { DELIVERY_FEE, MOBILE_NAV_CLEARANCE } from '../lib/constants'
import { useT, pluralItems } from '../i18n'

function CartLine({ item, isMobile }) {
  const format = useCurrencyStore((s) => s.format)
  const updateQty = useCartStore((s) => s.updateQty)
  const removeItem = useCartStore((s) => s.removeItem)
  const [dx, setDx] = useState(isMobile ? -26 : 0) // peek the delete zone on mobile
  const startX = useRef(0)
  const startDx = useRef(0)
  const { product, qty } = item

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX
    startDx.current = dx
  }
  const onTouchMove = (e) => {
    const delta = e.touches[0].clientX - startX.current
    let next = startDx.current + delta
    next = Math.max(-72, Math.min(0, next))
    setDx(next)
  }
  const onTouchEnd = () => {
    setDx(dx < -60 ? -72 : -26)
  }

  const lineTotal = format(product.uzs * qty, product.kzt * qty)

  return (
    <div className="relative overflow-hidden" style={{ borderRadius: 16 }}>
      {/* Delete zone behind the card */}
      <button
        onClick={() => removeItem(product.id)}
        className="absolute inset-y-0 left-0 flex items-center justify-center"
        style={{ width: 72, background: 'var(--pink)', color: '#fff' }}
        aria-label="Удалить"
      >
        <TrashIcon size={20} />
      </button>

      <div
        onTouchStart={isMobile ? onTouchStart : undefined}
        onTouchMove={isMobile ? onTouchMove : undefined}
        onTouchEnd={isMobile ? onTouchEnd : undefined}
        className="relative flex items-center gap-3"
        style={{
          background: 'var(--panel)',
          border: '1px solid var(--line)',
          borderRadius: 16,
          padding: 12,
          transform: `translateX(${isMobile ? dx : 0}px)`,
          transition: 'transform .18s ease',
        }}
      >
        <div className="shrink-0 flex items-center justify-center" style={{ width: 64, height: 64, background: 'var(--inset)', borderRadius: 12 }}>
          <ToyFigure src={product.img} alt={product.name} style={{ height: 52 }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>{product.name}</span>
            <RarityBadge rarity={product.rarity} />
          </div>
          <div style={{ color: 'var(--ink3)', fontSize: 12, marginTop: 2 }}>{product.series}</div>
          <div className="flex items-center justify-between" style={{ marginTop: 8 }}>
            <div className="flex items-center" style={{ background: 'var(--inset)', borderRadius: 10 }}>
              <button onClick={() => updateQty(product.id, qty - 1)} className="flex items-center justify-center active:scale-90" style={{ width: 30, height: 30, color: 'var(--accent)' }}><MinusIcon size={14} /></button>
              <span className="font-mono" style={{ width: 26, textAlign: 'center', fontSize: 13, color: 'var(--ink)' }}>{qty}</span>
              <button onClick={() => updateQty(product.id, qty + 1)} className="flex items-center justify-center active:scale-90" style={{ width: 30, height: 30, color: 'var(--accent)' }}><PlusIcon size={14} /></button>
            </div>
            <span className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: '#A78BFA' }}>{lineTotal}</span>
          </div>
        </div>

        {/* Desktop delete: an explicit X */}
        {!isMobile && (
          <button onClick={() => removeItem(product.id)} className="shrink-0 flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 999, background: 'var(--inset)', color: 'var(--ink3)' }} aria-label="Удалить">
            <CloseIcon size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

export default function Cart() {
  const navigate = useNavigate()
  const t = useT()
  const isMobile = useIsMobile()
  const items = useCartStore((s) => s.items)
  const count = useCartStore((s) => s.count())
  const currency = useCurrencyStore((s) => s.currency)
  const format = useCurrencyStore((s) => s.format)
  const subtotal = useCartStore((s) => s.total(currency))

  const delivery = DELIVERY_FEE
  const deliveryVal = currency === 'UZS' ? delivery.uzs : delivery.kzt
  const total = subtotal + (items.length ? deliveryVal : 0)

  if (items.length === 0) {
    return (
      <div className="mx-auto flex flex-col items-center justify-center text-center" style={{ maxWidth: 480, padding: '80px 24px' }}>
        <div className="flex items-center justify-center" style={{ width: 90, height: 90, borderRadius: 999, background: 'var(--inset)', color: 'var(--ink3)' }}>
          <CartIcon size={40} />
        </div>
        <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, marginTop: 20, color: 'var(--ink)' }}>{t('cart.empty')}</h2>
        <p style={{ color: 'var(--ink3)', marginTop: 6 }}>{t('cart.empty_text')}</p>
        <Button style={{ marginTop: 20 }} onClick={() => navigate('/catalog')}>{t('cart.to_catalog')}</Button>
      </div>
    )
  }

  return (
    <div className="mx-auto" style={{ maxWidth: 560, paddingBottom: 300 }}>
      <div className="flex items-center justify-between" style={{ padding: '16px 16px 8px' }}>
        <h1 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)' }}>{t('nav.cart')} · {pluralItems(count, t.lang)}</h1>
      </div>

      <div className="flex flex-col gap-3" style={{ padding: '4px 16px' }}>
        {items.map((it) => (
          <CartLine key={it.product.id} item={it} isMobile={isMobile} />
        ))}
      </div>

      {isMobile && (
        <div style={{ color: 'var(--ink3)', fontSize: 12, padding: '8px 16px' }}>{t('cart.swipe_hint')}</div>
      )}

      {/* Promo */}
      <div className="flex gap-2" style={{ padding: '8px 16px' }}>
        <input
          placeholder={t('cart.promo')}
          className="flex-1 outline-none"
          style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 12, padding: '11px 14px', color: 'var(--ink)', fontSize: 14 }}
        />
        <Button variant="outlined" style={{ padding: '11px 18px' }}>{t('common.apply')}</Button>
      </div>

      {/* Totals sheet — on mobile it floats as a card just above the pill nav;
          on desktop it sits flush at the bottom. */}
      <div
        className="fixed left-1/2 -translate-x-1/2"
        style={{
          bottom: isMobile ? MOBILE_NAV_CLEARANCE : 0,
          width: isMobile ? 'calc(100% - 24px)' : '100%',
          maxWidth: 560,
          zIndex: 40,
          background: 'var(--panel2)',
          borderRadius: isMobile ? 20 : '20px 20px 0 0',
          border: '1px solid var(--line)',
          boxShadow: '0 -12px 30px -14px rgba(0,0,0,.6)',
          padding: 18,
        }}
      >
        <Row label={t('cart.subtotal')} value={format(subtotal, subtotal)} />
        <Row label={t('cart.delivery')} value={format(delivery.uzs, delivery.kzt)} />
        <div style={{ height: 1, background: 'var(--line)', margin: '10px 0' }} />
        <Row label={t('cart.total')} value={format(total, total)} bold />
        <Button className="w-full" style={{ marginTop: 14 }} onClick={() => navigate('/checkout')}>{t('cart.checkout')}</Button>
      </div>
    </div>
  )
}

function Row({ label, value, bold }) {
  return (
    <div className="flex items-center justify-between" style={{ padding: '3px 0' }}>
      <span style={{ color: bold ? 'var(--ink)' : 'var(--ink2)', fontSize: bold ? 16 : 14, fontWeight: bold ? 800 : 500 }}>{label}</span>
      <span className="font-mono" style={{ color: 'var(--ink)', fontSize: bold ? 18 : 14, fontWeight: bold ? 800 : 600 }}>{value}</span>
    </div>
  )
}
