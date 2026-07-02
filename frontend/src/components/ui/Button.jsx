// Primary / outlined / ghost button. Primary carries the violet glow shadow.
export default function Button({
  variant = 'primary',
  className = '',
  style,
  children,
  ...rest
}) {
  const base = {
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    borderRadius: 16,
    padding: '14px 20px',
    fontSize: 15,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    border: '1px solid transparent',
    transition: 'transform .12s ease, opacity .12s ease, filter .12s ease',
  }
  const variants = {
    primary: {
      background: 'var(--accent)',
      color: '#fff',
      boxShadow: 'var(--btn-shadow)',
    },
    outlined: {
      background: 'transparent',
      color: 'var(--ink)',
      border: '1px solid var(--line)',
    },
    ghost: {
      background: 'var(--panel)',
      color: 'var(--ink)',
      border: '1px solid var(--line)',
    },
    dark: {
      background: '#1b2733',
      color: '#fff',
    },
  }
  return (
    <button
      className={`hover:brightness-110 active:scale-[.98] disabled:opacity-50 disabled:pointer-events-none ${className}`}
      style={{ ...base, ...variants[variant], ...style }}
      {...rest}
    >
      {children}
    </button>
  )
}
