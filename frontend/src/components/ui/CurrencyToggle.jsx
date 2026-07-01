import { useCurrencyStore } from '../../store/currencyStore'

// Pill toggle between UZS ("сум") and KZT ("₸"). Repricing is instant because
// every price component reads the store.
export default function CurrencyToggle({ className = '' }) {
  const currency = useCurrencyStore((s) => s.currency)
  const setCurrency = useCurrencyStore((s) => s.setCurrency)

  const opt = (value, label) => {
    const active = currency === value
    return (
      <button
        key={value}
        onClick={() => setCurrency(value)}
        className="font-mono transition-colors"
        style={{
          fontSize: 12,
          fontWeight: 700,
          padding: '5px 12px',
          borderRadius: 999,
          color: active ? '#fff' : 'var(--ink3)',
          background: active ? 'var(--accent)' : 'transparent',
        }}
      >
        {label}
      </button>
    )
  }

  return (
    <div
      className={`inline-flex items-center ${className}`}
      style={{
        background: 'var(--inset)',
        border: '1px solid var(--line)',
        borderRadius: 999,
        padding: 3,
      }}
    >
      {opt('UZS', 'сум')}
      {opt('KZT', '₸')}
    </div>
  )
}
