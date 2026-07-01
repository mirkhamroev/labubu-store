import { useT } from '../../i18n'

// Shared form field styles for the auth screens.
const fieldBox = {
  background: 'var(--panel)',
  border: '1px solid var(--line)',
  borderRadius: 14,
  padding: '13px 15px',
  color: 'var(--ink)',
  fontSize: 15,
  width: '100%',
  outline: 'none',
}

export function TextField({ label, ...rest }) {
  return (
    <label className="block" style={{ marginBottom: 14 }}>
      {label && <span style={{ display: 'block', fontSize: 13, color: 'var(--ink3)', marginBottom: 6 }}>{label}</span>}
      <input style={fieldBox} {...rest} />
    </label>
  )
}

// Phone input with a country-prefix selector (+998 / +7).
export function PhoneField({ prefix, onPrefixChange, value, onChange }) {
  const t = useT()
  return (
    <label className="block" style={{ marginBottom: 14 }}>
      <span style={{ display: 'block', fontSize: 13, color: 'var(--ink3)', marginBottom: 6 }}>{t('auth.phone')}</span>
      <div className="flex gap-2">
        <select
          value={prefix}
          onChange={(e) => onPrefixChange(e.target.value)}
          style={{ ...fieldBox, width: 'auto' }}
        >
          <option value="+998">🇺🇿 +998</option>
          <option value="+7">🇰🇿 +7</option>
        </select>
        <input style={fieldBox} inputMode="tel" placeholder="90 123 45 67" value={value} onChange={onChange} />
      </div>
    </label>
  )
}

// Password field that always renders a fixed 12-dot mask over a transparent
// input — a deliberate visual choice from the design spec.
export function PasswordField({ label, value, onChange }) {
  return (
    <label className="block" style={{ marginBottom: 14 }}>
      {label && <span style={{ display: 'block', fontSize: 13, color: 'var(--ink3)', marginBottom: 6 }}>{label}</span>}
      <div className="relative" style={fieldBox}>
        <span
          className="pointer-events-none select-none"
          style={{ letterSpacing: 3, color: value ? 'var(--ink)' : 'var(--ink3)', fontSize: 15 }}
        >
          {'•'.repeat(12)}
        </span>
        <input
          type="password"
          value={value}
          onChange={onChange}
          className="absolute inset-0 w-full h-full"
          style={{ background: 'transparent', border: 'none', outline: 'none', color: 'transparent', caretColor: 'var(--accent)', padding: '13px 15px' }}
        />
      </div>
    </label>
  )
}
