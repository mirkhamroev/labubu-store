import { RARITY } from '../../data/products'
import { useT } from '../../i18n'

// Colored rarity pill per the design system. Falls back to `common`.
// The label is translated; the color/background come from the rarity table.
export default function RarityBadge({ rarity, className = '', style }) {
  const t = useT()
  const key = RARITY[rarity] ? rarity : 'common'
  const r = RARITY[key]
  return (
    <span
      className={`font-mono uppercase inline-block ${className}`}
      style={{
        color: r.color,
        background: r.bg,
        fontSize: 9.5,
        letterSpacing: '.12em',
        padding: '3.5px 7.5px',
        borderRadius: 6,
        lineHeight: 1,
        ...style,
      }}
    >
      {t(`rarity.${key}`)}
    </span>
  )
}
