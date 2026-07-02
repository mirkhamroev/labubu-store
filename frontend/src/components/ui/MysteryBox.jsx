import { useState } from 'react'
import ToyFigure from './ToyFigure'
import RarityBadge from './RarityBadge'
import Button from './Button'
import { pickMysteryProduct, MYSTERY_ODDS, RARITY } from '../../data/products'
import { useCurrencyStore } from '../../store/currencyStore'
import { useCartStore } from '../../store/cartStore'
import { MYSTERY_BOX_PRICE } from '../../lib/constants'
import { useT } from '../../i18n'

// The blind-box mechanic: idle (floating box) → opening (shaking, 900ms) →
// revealed (glowing aura + popped-in figure). Tapping the revealed figure adds
// it to the cart.
export default function MysteryBox() {
  const format = useCurrencyStore((s) => s.format)
  const addItem = useCartStore((s) => s.addItem)
  const t = useT()
  const [state, setState] = useState('idle') // idle | opening | revealed
  const [won, setWon] = useState(null)
  const [added, setAdded] = useState(false)

  const open = () => {
    if (state === 'opening') return
    setState('opening')
    setWon(null)
    setAdded(false)
    setTimeout(() => {
      setWon(pickMysteryProduct())
      setState('revealed')
    }, 900)
  }

  const addToCart = () => {
    if (!won || added) return
    addItem(won)
    setAdded(true)
  }

  const revealed = state === 'revealed' && won
  const glowColor = won ? RARITY[won.rarity].color : 'var(--accent)'

  return (
    <div className="flex flex-col items-center w-full">
      {/* Stage — no visible frame, but clips the oversized glow/ray layers so
          their rotating bounding boxes never overflow the viewport (which would
          make the fixed mobile navbar oscillate its width). */}
      <div className="relative flex items-center justify-center" style={{ width: 320, height: 400, overflow: 'hidden', borderRadius: 32 }}>
        {/* AI glow: a heavily blurred, slowly-drifting gradient tinted to the
            accent (idle) or the won rarity (revealed). */}
        <div
          aria-hidden="true"
          className="absolute anim-spin-slow"
          style={{
            width: 380,
            height: 380,
            borderRadius: '50%',
            background: `conic-gradient(from 0deg, ${glowColor}66, var(--cyan)44, ${glowColor}55, transparent 70%, ${glowColor}66)`,
            filter: 'blur(44px)',
            opacity: revealed ? 0.95 : 0.7,
            transition: 'opacity .4s ease',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute anim-pulse-dot"
          style={{
            width: 240,
            height: 240,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${glowColor}55, transparent 65%)`,
            filter: 'blur(28px)',
          }}
        />

        {revealed ? (
          <>
            {/* Reveal burst rays on top of the ambient glow */}
            <div
              aria-hidden="true"
              className="absolute anim-spin-ray"
              style={{
                width: 440,
                height: 440,
                borderRadius: '50%',
                background: `conic-gradient(${glowColor}55, transparent 25%, ${glowColor}55 50%, transparent 75%, ${glowColor}55)`,
                filter: 'blur(6px)',
                opacity: 0.5,
              }}
            />
            <div
              role="button"
              tabIndex={0}
              aria-label={`${t('a11y.add_cart')}: ${won.name}`}
              onClick={addToCart}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  addToCart()
                }
              }}
              className="relative anim-pop cursor-pointer transition-transform hover:scale-105 active:scale-95"
              style={{ zIndex: 2 }}
            >
              <ToyFigure src={won.img} alt={won.name} style={{ height: 300 }} />
            </div>
          </>
        ) : (
          <div className="relative" style={{ zIndex: 2, transform: 'scale(1.35)' }}>
            <GiftBox shaking={state === 'opening'} />
          </div>
        )}
      </div>

      {/* Reveal line */}
      <div className="text-center" style={{ marginTop: 16, minHeight: 24 }}>
        {revealed ? (
          <span className="font-mono inline-flex items-center gap-2" style={{ fontSize: 13, color: glowColor, fontWeight: 700 }}>
            {t('mystery.dropped')} · {won.name} · <RarityBadge rarity={won.rarity} />
          </span>
        ) : (
          <span style={{ color: 'var(--ink3)', fontSize: 13 }}>
            {state === 'opening' ? t('mystery.opening') : t('mystery.hint')}
          </span>
        )}
      </div>

      {/* Add-to-cart hint / confirmation (only after reveal) */}
      {revealed && (
        <div className="text-center" style={{ marginTop: 6, minHeight: 18 }}>
          {added ? (
            <span className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)' }}>{t('mystery.added')}</span>
          ) : (
            <span style={{ fontSize: 12, color: 'var(--ink3)' }}>{t('mystery.tap_add')}</span>
          )}
        </div>
      )}

      {/* Odds row */}
      <div className="flex flex-wrap items-center justify-center gap-2" style={{ marginTop: 16 }}>
        {MYSTERY_ODDS.map((o) => {
          const r = RARITY[o.rarity]
          return (
            <span
              key={o.rarity}
              className="font-mono"
              style={{ fontSize: 11, color: r.color, border: `1px solid ${r.color}55`, borderRadius: 999, padding: '4px 10px' }}
            >
              {t(`rarity.${o.rarity}`)} {o.pct}%
            </span>
          )
        })}
      </div>

      {/* Button */}
      <Button
        onClick={open}
        disabled={state === 'opening'}
        className="w-full"
        style={{ marginTop: 20, maxWidth: 320 }}
      >
        {state === 'idle' && `${t('mystery.open')} · ${format(MYSTERY_BOX_PRICE.uzs, MYSTERY_BOX_PRICE.kzt)}`}
        {state === 'opening' && t('mystery.opening_btn')}
        {state === 'revealed' && t('mystery.open_again')}
      </Button>
    </div>
  )
}

function GiftBox({ shaking }) {
  return (
    <div className={`relative anim-float-fast ${shaking ? 'anim-shake' : ''}`} style={{ width: 150, height: 150 }}>
      {/* box body */}
      <div
        className="absolute"
        style={{
          bottom: 0,
          left: 15,
          width: 120,
          height: 100,
          borderRadius: 12,
          background: 'linear-gradient(150deg,#7C5CFF,#5B3FE0)',
          boxShadow: '0 16px 30px -8px rgba(124,92,255,.7)',
        }}
      />
      {/* lid */}
      <div
        className="absolute"
        style={{ bottom: 92, left: 6, width: 138, height: 28, borderRadius: 8, background: 'linear-gradient(150deg,#8f72ff,#6a4ee6)' }}
      />
      {/* ribbon vertical */}
      <div className="absolute" style={{ bottom: 0, left: 68, width: 14, height: 120, background: 'rgba(255,255,255,.35)' }} />
      {/* ribbon horizontal */}
      <div className="absolute" style={{ bottom: 92, left: 6, width: 138, height: 14, background: 'rgba(255,255,255,.35)' }} />
      {/* "?" */}
      <span
        className="absolute font-display"
        style={{ bottom: 26, left: 0, width: 150, textAlign: 'center', fontSize: 40, fontWeight: 900, color: 'rgba(255,255,255,.9)' }}
      >
        ?
      </span>
    </div>
  )
}
