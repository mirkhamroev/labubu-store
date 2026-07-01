// Bare centered shell for /login and /register (no nav chrome).
export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: 'var(--screen)', padding: '32px 20px' }}>
      <div className="w-full" style={{ maxWidth: 400 }}>
        <div className="text-center" style={{ marginBottom: 28 }}>
          <div className="font-display" style={{ fontSize: 34, fontWeight: 900, color: 'var(--ink)' }}>LABUBO</div>
          {subtitle && <div style={{ color: 'var(--ink2)', marginTop: 6 }}>{subtitle}</div>}
        </div>
        {children}
      </div>
    </div>
  )
}
