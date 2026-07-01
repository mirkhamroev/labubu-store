import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RarityBadge from './RarityBadge'
import ToyFigure from './ToyFigure'
import { HeartIcon, PlusIcon } from './Icons'
import { useCurrencyStore } from '../../store/currencyStore'
import { useCartStore } from '../../store/cartStore'

// Standard product tile. Lifts + glows border on desktop hover.
export default function ProductCard({ product, onClick, figureHeight = 140 }) {
  const navigate = useNavigate()
  const format = useCurrencyStore((s) => s.format)
  const addItem = useCartStore((s) => s.addItem)
  const [fav, setFav] = useState(false)
  const [hover, setHover] = useState(false)

  const go = onClick || (() => navigate(`/product/${product.id}`))

  return (
    <div
      onClick={go}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative cursor-pointer"
      style={{
        background: 'var(--panel)',
        border: `1px solid ${hover ? 'var(--accent)' : 'var(--line)'}`,
        borderRadius: 18,
        padding: 16,
        transform: hover ? 'translateY(-6px)' : 'none',
        transition: 'transform .18s ease, border-color .18s ease',
      }}
    >
      <RarityBadge rarity={product.rarity} className="absolute" style={{ top: 12, left: 12, zIndex: 2 }} />
      <button
        onClick={(e) => {
          e.stopPropagation()
          setFav((v) => !v)
        }}
        className="absolute active:scale-90"
        style={{ top: 10, right: 10, zIndex: 2, color: fav ? 'var(--pink)' : 'var(--ink3)' }}
        aria-label="В избранное"
      >
        <HeartIcon size={20} filled={fav} />
      </button>

      <div className="flex items-center justify-center" style={{ height: figureHeight }}>
        <ToyFigure src={product.img} alt={product.name} style={{ height: '100%', maxWidth: '100%' }} />
      </div>

      <div style={{ color: 'var(--ink3)', fontSize: 11, marginTop: 6 }}>{product.series}</div>
      <div style={{ fontWeight: 700, fontSize: 15, marginTop: 2, color: 'var(--ink)' }}>{product.name}</div>

      <div className="flex items-center justify-between" style={{ marginTop: 10 }}>
        <span className="font-mono" style={{ color: '#A78BFA', fontSize: 14, fontWeight: 700 }}>
          {format(product.uzs, product.kzt)}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation()
            addItem(product)
          }}
          className="flex items-center justify-center active:scale-90"
          style={{
            width: 34,
            height: 34,
            borderRadius: 999,
            background: 'var(--accent)',
            color: '#fff',
            boxShadow: '0 6px 16px -6px rgba(124,92,255,.8)',
          }}
          aria-label="Добавить в корзину"
        >
          <PlusIcon size={18} />
        </button>
      </div>
    </div>
  )
}
