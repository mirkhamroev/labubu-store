import { useEffect, useState } from 'react'
import { useT } from '../../i18n'

function diff(target) {
  const ms = Math.max(0, target - Date.now())
  const s = Math.floor(ms / 1000)
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  }
}

const pad = (n) => String(n).padStart(2, '0')

// Ticks every second. Days/hours use --ink; mins/secs use accent violet.
export default function CountdownTimer({ targetDate, cellWidth, className = '' }) {
  const tr = useT()
  const [time, setTime] = useState(() => diff(targetDate))

  useEffect(() => {
    const id = setInterval(() => setTime(diff(targetDate)), 1000)
    return () => clearInterval(id)
  }, [targetDate])

  const cells = [
    { label: tr('time.d'), value: time.d, accent: false },
    { label: tr('time.h'), value: time.h, accent: false },
    { label: tr('time.m'), value: time.m, accent: true },
    { label: tr('time.s'), value: time.s, accent: true },
  ]

  return (
    <div className={`flex gap-2 ${className}`}>
      {cells.map((c) => (
        <div
          key={c.label}
          className="flex flex-col items-center"
          style={{
            width: cellWidth,
            flex: cellWidth ? 'none' : 1,
            background: 'var(--inset)',
            border: '1px solid var(--line)',
            borderRadius: 12,
            padding: '8px 4px',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: cellWidth ? 26 : 22,
              fontWeight: 700,
              color: c.accent ? 'var(--accent)' : 'var(--ink)',
            }}
          >
            {pad(c.value)}
          </span>
          <span
            className="font-mono"
            style={{ fontSize: 9, letterSpacing: '.14em', color: 'var(--ink3)', marginTop: 2 }}
          >
            {c.label}
          </span>
        </div>
      ))}
    </div>
  )
}
