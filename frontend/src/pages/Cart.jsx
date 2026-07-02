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
  const t = useT()
  const format = useCurrencyStore((s) => s.format)
  const updateQty = useCartStore((s) => s.updateQty)
  const removeItem = useCartStore((s) => s.removeItem)
  const [dx, setDx] = useState(0) // 0 = closed; swipe left reveals the delete zone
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
    setDx(dx < -60 ? -72 : 0)
  }

  const lineTotal = format(product.uzs * qty, product.kzt * qty)

  const nameRow = (
    <div className="flex items-center gap-2">
      <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>{product.name}</span>
      <RarityBadge rarity={product.rarity} />
    </div>
  )
  const series = <div style={{ color: 'var(--ink3)', fontSize: 12, marginTop: 2 }}>{product.series}</div>
  const qtyRow = (
    <div className="flex items-center justify-between" style={{ marginTop: 8 }}>
      <div className="flex items-center" style={{ background: 'var(--inset)', borderRadius: 10 }}>
        <button onClick={() => updateQty(product.id, qty - 1)} aria-label={t('a11y.qty_dec')} className="flex items-center justify-center active:scale-90" style={{ width: 30, height: 30, color: 'var(--accent)' }}><MinusIcon size={14} /></button>
        <span className="font-mono" style={{ width: 26, textAlign: 'center', fontSize: 13, color: 'var(--ink)' }}>{qty}</span>
        <button onClick={() => updateQty(product.id, qty + 1)} aria-label={t('a11y.qty_inc')} className="flex items-center justify-center active:scale-90" style={{ width: 30, height: 30, color: 'var(--accent)' }}><PlusIcon size={14} /></button>
      </div>
      <span className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: '#A78BFA' }}>{lineTotal}</span>
    </div>
  )

  // Mobile: stack the info first, then the picture in its own full-width,
  // responsive row (avoids the cramped left-thumbnail layout). Desktop keeps
  // the compact horizontal row.
  if (isMobile) {
    return (
      <div className="relative overflow-hidden" style={{ borderRadius: 16 }}>
        <button
          onClick={() => removeItem(product.id)}
          className="absolute inset-y-0 right-0 flex items-center justify-center"
          style={{ width: 72, background: 'var(--pink)', color: '#fff' }}
          aria-label={t('a11y.remove')}
        >
          <TrashIcon size={20} />
        </button>

        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative flex flex-col"
          style={{
            background: 'var(--panel)',
            border: '1px solid var(--line)',
            borderRadius: 16,
            padding: 12,
            transform: `translateX(${dx}px)`,
            transition: 'transform .18s ease',
          }}
        >
          {nameRow}
          {series}
          {qtyRow}
          {/* Picture — placed after the name, series and quantity control. */}
          <div className="flex items-center justify-center" style={{ marginTop: 12, height: 150, background: 'var(--inset)', borderRadius: 12, padding: 10 }}>
            <ToyFigure src={product.img} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative" style={{ borderRadius: 16 }}>
      <div
        className="relative flex items-center gap-3"
        style={{
          background: 'var(--panel)',
          border: '1px solid var(--line)',
          borderRadius: 16,
          padding: 12,
        }}
      >
        <div className="shrink-0 flex items-center justify-center" style={{ width: 64, height: 64, background: 'var(--inset)', borderRadius: 12, padding: 6 }}>
          <ToyFigure src={product.img} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
        </div>
        <div className="flex-1 min-w-0">
          {nameRow}
          {series}
          {qtyRow}
        </div>

        <button onClick={() => removeItem(product.id)} className="shrink-0 flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 999, background: 'var(--inset)', color: 'var(--ink3)' }} aria-label={t('a11y.remove')}>
          <CloseIcon size={16} />
        </button>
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
    <div className="mx-auto" style={{ maxWidth: 560, paddingBottom: isMobile ? 300 : 0 }}>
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

      {/* Totals sheet — on mobile it floats as a card just above the pill nav
          (fixed). On the web it sits in normal flow after the cart, leaving a
          little breathing room above the page footer. */}
      <div
        className={isMobile ? 'fixed left-1/2 -translate-x-1/2' : ''}
        style={
          isMobile
            ? {
                bottom: MOBILE_NAV_CLEARANCE,
                width: 'calc(100% - 24px)',
                maxWidth: 560,
                zIndex: 40,
                background: 'var(--panel2)',
                borderRadius: 20,
                border: '1px solid var(--line)',
                boxShadow: '0 -12px 30px -14px rgba(0,0,0,.6)',
                padding: 18,
              }
            : {
                margin: '20px 16px 40px',
                background: 'var(--panel2)',
                borderRadius: 20,
                border: '1px solid var(--line)',
                boxShadow: '0 12px 30px -16px rgba(0,0,0,.5)',
                padding: 18,
              }
        }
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
