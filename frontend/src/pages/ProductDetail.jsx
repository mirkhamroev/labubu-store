import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useIsMobile } from '../hooks/useIsMobile'
import { getProduct, PRODUCTS, RARITY } from '../data/products'
import { useCurrencyStore } from '../store/currencyStore'
import { useCartStore } from '../store/cartStore'
import ToyFigure from '../components/ui/ToyFigure'
import RarityBadge from '../components/ui/RarityBadge'
import Button from '../components/ui/Button'
import { BackIcon, ShareIcon, HeartIcon, StarIcon, PlusIcon, MinusIcon, TruckIcon, StoreIcon } from '../components/ui/Icons'
import CurrencyToggle from '../components/ui/CurrencyToggle'
import { MOBILE_NAV_CLEARANCE } from '../lib/constants'
import { useT } from '../i18n'

const HATCH = 'repeating-linear-gradient(45deg, rgba(255,255,255,.06) 0 2px, transparent 2px 12px)'
const GALLERY_BG = 'radial-gradient(circle at 50% 40%, #2a1060, #0e0a1e)'
const SPEC_KEYS = ['product.spec_height', 'product.spec_material', 'product.spec_run']
const oldPrice = (n) => Math.round(n / 0.8)

function useProduct() {
  const { id } = useParams()
  return getProduct(id) || PRODUCTS[0]
}

function SpecChip({ children }) {
  return (
    <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink3)', border: '1px solid var(--line)', background: 'var(--inset)', borderRadius: 8, padding: '6px 10px' }}>
      {children}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Mobile                                                                     */
/* -------------------------------------------------------------------------- */
function MobileProduct() {
  const p = useProduct()
  const navigate = useNavigate()
  const t = useT()
  const format = useCurrencyStore((s) => s.format)
  const addItem = useCartStore((s) => s.addItem)
  const [fav, setFav] = useState(false)
  const [dot, setDot] = useState(0)

  return (
    <div style={{ paddingBottom: MOBILE_NAV_CLEARANCE + 88 }}>
      {/* Top bar */}
      <div className="flex items-center justify-between" style={{ padding: '10px 16px' }}>
        <IconBtn onClick={() => navigate(-1)} label={t('a11y.back')}><BackIcon size={20} /></IconBtn>
        <CurrencyToggle />
        <IconBtn label={t('a11y.share')}><ShareIcon size={18} /></IconBtn>
      </div>

      {/* Gallery */}
      <div className="relative mx-4 overflow-hidden" style={{ height: 360, borderRadius: 22, background: GALLERY_BG }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: HATCH }} />
        <div className="absolute flex items-center gap-2" style={{ top: 14, left: 14 }}>
          <RarityBadge rarity={p.rarity} />
          <span className="font-mono" style={{ fontSize: 10, color: 'var(--ink3)' }}>· 1/500</span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <ToyFigure src={p.img} alt={p.name} priority style={{ height: 260 }} />
        </div>
        <div className="absolute inset-x-0 flex justify-center gap-1.5" style={{ bottom: 14 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: i === dot ? 18 : 6, height: 6, borderRadius: 999, background: i === dot ? 'var(--accent)' : 'rgba(255,255,255,.35)', transition: 'width .2s' }} />
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ padding: '12px 16px' }}>
        {[0, 1, 2].map((i) => (
          <button key={i} onClick={() => setDot(i)} aria-label={`${p.name} — ${i + 1}`} className="shrink-0 flex items-center justify-center" style={{ width: 62, height: 62, borderRadius: 12, background: 'var(--inset)', border: `1px solid ${i === dot ? 'var(--accent)' : 'var(--line)'}` }}>
            <ToyFigure src={p.img} alt="" style={{ height: 44 }} />
          </button>
        ))}
        <button className="shrink-0 font-mono flex items-center justify-center" style={{ width: 62, height: 62, borderRadius: 12, background: 'var(--inset)', border: '1px solid var(--accent)', color: 'var(--accent)', fontSize: 12, fontWeight: 700 }}>360°</button>
      </div>

      {/* Info */}
      <div style={{ padding: '4px 16px' }}>
        <div style={{ color: 'var(--ink3)', fontSize: 12 }}>{p.series}</div>
        <h1 className="font-display" style={{ fontSize: 34, fontWeight: 900, color: 'var(--ink)', lineHeight: 1 }}>{p.name}</h1>
        <div className="flex items-center gap-3" style={{ marginTop: 8 }}>
          <span className="font-mono" style={{ fontSize: 22, fontWeight: 700, color: '#A78BFA' }}>{format(p.uzs, p.kzt)}</span>
          <span className="font-mono" style={{ fontSize: 14, color: 'var(--ink3)', textDecoration: 'line-through' }}>{format(oldPrice(p.uzs), oldPrice(p.kzt))}</span>
          <span style={{ fontSize: 11, fontWeight: 700, background: 'var(--green)', color: '#04120b', borderRadius: 6, padding: '2px 6px' }}>−20%</span>
        </div>
        <p style={{ color: 'var(--ink2)', fontSize: 14, marginTop: 12, lineHeight: 1.6 }}>
          {t('product.desc', { name: p.name, series: p.series })}
        </p>
        <div className="flex flex-wrap gap-2" style={{ marginTop: 14 }}>
          {SPEC_KEYS.map((k) => <SpecChip key={k}>{t(k)}</SpecChip>)}
        </div>
      </div>

      {/* Floating CTA — pinned above the pill nav. */}
      <div
        className="fixed left-1/2 -translate-x-1/2 flex items-center gap-3"
        style={{
          bottom: MOBILE_NAV_CLEARANCE,
          width: 'calc(100% - 24px)',
          maxWidth: 440 - 24,
          zIndex: 40,
          padding: '12px',
          background: 'var(--panel2)',
          border: '1px solid var(--line)',
          borderRadius: 18,
          boxShadow: '0 -10px 30px -12px rgba(0,0,0,.5)',
        }}
      >
        <button onClick={() => setFav((v) => !v)} aria-label={t('a11y.favorite')} aria-pressed={fav} className="flex items-center justify-center" style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--inset)', border: '1px solid var(--line)', color: fav ? 'var(--pink)' : 'var(--ink2)' }}>
          <HeartIcon size={22} filled={fav} />
        </button>
        <Button className="flex-1" onClick={() => { addItem(p); navigate('/cart') }}>
          {t('product.add')} · {format(p.uzs, p.kzt)}
        </Button>
      </div>
    </div>
  )
}

function IconBtn({ children, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label} className="flex items-center justify-center active:scale-95" style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--ink)' }}>
      {children}
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/* Desktop                                                                    */
/* -------------------------------------------------------------------------- */
function DesktopProduct() {
  const p = useProduct()
  const navigate = useNavigate()
  const t = useT()
  const format = useCurrencyStore((s) => s.format)
  const addItem = useCartStore((s) => s.addItem)
  const [qty, setQty] = useState(1)
  const [fav, setFav] = useState(false)
  const [thumb, setThumb] = useState(0)

  return (
    <div style={{ padding: '24px 0 60px' }}>
      <div style={{ color: 'var(--ink3)', fontSize: 13, marginBottom: 20 }}>
        <Link to="/catalog">{t('nav.catalog')}</Link> / {p.series} / <span style={{ color: 'var(--ink2)' }}>{p.name}</span>
      </div>

      <div className="flex" style={{ gap: 48 }}>
        {/* Sticky gallery */}
        <div className="sticky self-start flex" style={{ top: 90, gap: 16, width: 560 }}>
          <div className="flex flex-col gap-2 shrink-0">
            {[0, 1, 2].map((i) => (
              <button key={i} onClick={() => setThumb(i)} className="flex items-center justify-center" style={{ width: 64, height: 64, borderRadius: 12, background: 'var(--inset)', border: `1px solid ${i === thumb ? 'var(--accent)' : 'var(--line)'}` }}>
                <ToyFigure src={p.img} alt="" style={{ height: 46 }} />
              </button>
            ))}
            <span className="font-mono flex items-center justify-center" style={{ width: 64, height: 64, borderRadius: 12, background: 'var(--inset)', border: '1px solid var(--accent)', color: 'var(--accent)', fontSize: 12, fontWeight: 700 }}>360°</span>
          </div>
          <div className="relative flex-1 overflow-hidden flex items-center justify-center" style={{ height: 520, borderRadius: 22, background: GALLERY_BG }}>
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: HATCH }} />
            <div className="absolute flex items-center gap-2" style={{ top: 16, left: 16 }}>
              <RarityBadge rarity={p.rarity} />
              <span className="font-mono" style={{ fontSize: 10, color: 'var(--ink3)' }}>· 1/500</span>
            </div>
            <ToyFigure src={p.img} alt={p.name} priority style={{ height: 340 }} />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1" style={{ maxWidth: 500 }}>
          <div style={{ color: 'var(--ink3)', fontSize: 13 }}>{p.series}</div>
          <h1 className="font-display" style={{ fontSize: 56, fontWeight: 900, color: 'var(--ink)', lineHeight: 0.9 }}>{p.name}</h1>

          <div className="flex items-center gap-3" style={{ marginTop: 14 }}>
            <span className="font-mono" style={{ fontSize: 28, fontWeight: 700, color: '#A78BFA' }}>{format(p.uzs, p.kzt)}</span>
            <span className="font-mono" style={{ fontSize: 16, color: 'var(--ink3)', textDecoration: 'line-through' }}>{format(oldPrice(p.uzs), oldPrice(p.kzt))}</span>
            <span style={{ fontSize: 12, fontWeight: 700, background: 'var(--green)', color: '#04120b', borderRadius: 6, padding: '3px 7px' }}>−20%</span>
          </div>

          <div className="flex items-center gap-2" style={{ marginTop: 10, color: 'var(--gold)' }}>
            {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} size={16} />)}
            <span style={{ color: 'var(--ink3)', fontSize: 13 }}>{t('product.rating_note')}</span>
          </div>

          <p style={{ color: 'var(--ink2)', fontSize: 15, marginTop: 16, lineHeight: 1.6 }}>
            {t('product.desc', { name: p.name, series: p.series })}
          </p>

          <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>
            {[...SPEC_KEYS, 'product.spec_rating'].map((k) => <SpecChip key={k}>{t(k)}</SpecChip>)}
          </div>

          {/* Quantity + add */}
          <div className="flex items-center gap-3" style={{ marginTop: 24 }}>
            <div className="flex items-center" style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 14 }}>
              <StepBtn onClick={() => setQty((q) => Math.max(1, q - 1))} label={t('a11y.qty_dec')}><MinusIcon size={16} /></StepBtn>
              <span className="font-mono" style={{ width: 34, textAlign: 'center', fontWeight: 700, color: 'var(--ink)' }}>{qty}</span>
              <StepBtn onClick={() => setQty((q) => q + 1)} label={t('a11y.qty_inc')}><PlusIcon size={16} /></StepBtn>
            </div>
            <Button className="flex-1" onClick={() => { addItem(p, qty); navigate('/cart') }}>
              {t('product.add')} · {format(p.uzs * qty, p.kzt * qty)}
            </Button>
            <button onClick={() => setFav((v) => !v)} aria-label={t('a11y.favorite')} aria-pressed={fav} className="flex items-center justify-center" style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--panel)', border: '1px solid var(--line)', color: fav ? 'var(--pink)' : 'var(--ink2)' }}>
              <HeartIcon size={22} filled={fav} />
            </button>
          </div>

          {/* Fulfillment cards */}
          <div className="grid grid-cols-2 gap-3" style={{ marginTop: 20 }}>
            <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 12, padding: 14 }}>
              <TruckIcon size={20} style={{ color: 'var(--accent)' }} />
              <div style={{ fontWeight: 700, fontSize: 13, marginTop: 6, color: 'var(--ink)' }}>{t('product.delivery')}</div>
              <div style={{ color: 'var(--ink3)', fontSize: 12 }}>{t('product.delivery_from')}</div>
            </div>
            <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 12, padding: 14 }}>
              <StoreIcon size={20} style={{ color: 'var(--accent)' }} />
              <div style={{ fontWeight: 700, fontSize: 13, marginTop: 6, color: 'var(--ink)' }}>{t('product.pickup')}</div>
              <div style={{ color: 'var(--ink3)', fontSize: 12 }}>{t('common.free')}</div>
            </div>
          </div>

          <div className="font-mono" style={{ marginTop: 16, color: 'var(--ink3)', fontSize: 13 }}>
            {t('product.trust')} <span style={{ color: '#19D2C0' }}>Payme</span> · <span style={{ color: '#0098EB' }}>Click</span> · <span style={{ color: '#F14635' }}>Kaspi Pay</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function StepBtn({ children, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label} className="flex items-center justify-center active:scale-90" style={{ width: 42, height: 42, color: 'var(--accent)' }}>
      {children}
    </button>
  )
}

export default function ProductDetail() {
  const isMobile = useIsMobile()
  return isMobile ? <MobileProduct /> : <DesktopProduct />
}
