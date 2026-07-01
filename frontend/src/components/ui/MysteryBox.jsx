import { useState } from 'react'
import ToyFigure from './ToyFigure'
import RarityBadge from './RarityBadge'
import Button from './Button'
import { pickMysteryProduct, MYSTERY_ODDS, RARITY } from '../../data/products'
import { useCurrencyStore } from '../../store/currencyStore'
import { MYSTERY_BOX_PRICE } from '../../lib/constants'
import { useT } from '../../i18n'

// The blind-box mechanic: idle (floating box) → opening (shaking, 900ms) →
// revealed (spinning rays tinted to the won rarity + popped-in figure).
export default function MysteryBox() {
  const format = useCurrencyStore((s) => s.format)
  const t = useT()
  const [state, setState] = useState('idle') // idle | opening | revealed
  const [won, setWon] = useState(null)

  const open = () => {
    if (state === 'opening') return
    setState('opening')
    setWon(null)
    setTimeout(() => {
      setWon(pickMysteryProduct())
      setState('revealed')
    }, 900)
  }

  const wonColor = won ? RARITY[won.rarity].color : 'var(--accent)'

  return (
    <div className="flex flex-col items-center w-full">
      {/* Stage */}
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          width: 230,
          height: 300,
          background: 'var(--inset)',
          borderRadius: 24,
          boxShadow: 'inset 0 0 60px rgba(124,92,255,.3)',
        }}
      >
        {state === 'revealed' && won ? (
          <>
            <div
              className="absolute anim-spin-ray"
              style={{
                width: 460,
                height: 460,
                background: `conic-gradient(${wonColor}55, transparent 25%, ${wonColor}55 50%, transparent 75%, ${wonColor}55)`,
                opacity: 0.6,
              }}
            />
            <ToyFigure src={won.img} alt={won.name} className="anim-pop relative" style={{ height: 220, zIndex: 2 }} />
          </>
        ) : (
          <GiftBox shaking={state === 'opening'} />
        )}
      </div>

      {/* Reveal line */}
      <div className="text-center" style={{ marginTop: 16, minHeight: 24 }}>
        {state === 'revealed' && won ? (
          <span className="font-mono inline-flex items-center gap-2" style={{ fontSize: 13, color: wonColor, fontWeight: 700 }}>
            {t('mystery.dropped')} · {won.name} · <RarityBadge rarity={won.rarity} />
          </span>
        ) : (
          <span style={{ color: 'var(--ink3)', fontSize: 13 }}>
            {state === 'opening' ? t('mystery.opening') : t('mystery.hint')}
          </span>
        )}
      </div>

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
