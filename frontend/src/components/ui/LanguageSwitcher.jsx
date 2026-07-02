import { useEffect, useRef, useState } from 'react'
import { useLangStore, LANGUAGES, useT } from '../../i18n'

// Compact language picker. `variant="menu"` (default) is a button that opens a
// dropdown; `variant="row"` renders the inline RU · UZ · KK · EN row used in
// the desktop footer.
export default function LanguageSwitcher({ variant = 'menu', className = '' }) {
  const lang = useLangStore((s) => s.lang)
  const setLang = useLangStore((s) => s.setLang)
  const t = useT()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  if (variant === 'row') {
    return (
      <div className={`flex items-center gap-4 ${className}`} style={{ fontSize: 13 }}>
        {LANGUAGES.map((l) => {
          const active = l.code === lang
          return (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              style={{
                color: active ? 'var(--accent)' : 'var(--ink3)',
                fontWeight: active ? 700 : 500,
                borderBottom: active ? '2px solid var(--accent)' : '2px solid transparent',
                paddingBottom: 2,
              }}
            >
              {l.label}
            </button>
          )
        })}
      </div>
    )
  }

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="font-mono inline-flex items-center gap-1 transition-opacity hover:opacity-70 active:scale-95"
        aria-label={t('a11y.lang')}
        style={{
          height: 38,
          padding: '0 12px',
          borderRadius: 12,
          background: 'var(--panel)',
          border: '1px solid var(--line)',
          color: 'var(--ink)',
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        {current.label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div
          className="absolute right-0 z-50"
          style={{ top: 44, minWidth: 150, background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 12, padding: 6, boxShadow: '0 16px 40px -12px rgba(0,0,0,.5)' }}
        >
          {LANGUAGES.map((l) => {
            const active = l.code === lang
            return (
              <button
                key={l.code}
                onClick={() => {
                  setLang(l.code)
                  setOpen(false)
                }}
                className="w-full flex items-center justify-between"
                style={{ padding: '9px 10px', borderRadius: 8, background: active ? 'var(--inset)' : 'transparent', color: active ? 'var(--accent)' : 'var(--ink)', fontSize: 14, fontWeight: active ? 700 : 500 }}
              >
                {l.name}
                <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink3)' }}>{l.label}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
