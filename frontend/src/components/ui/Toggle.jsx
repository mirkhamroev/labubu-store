// iOS-style on/off switch.
export default function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative shrink-0 active:scale-95"
      style={{
        width: 46,
        height: 28,
        borderRadius: 999,
        background: checked ? 'var(--accent)' : 'var(--line)',
        transition: 'background .18s ease',
      }}
    >
      <span
        className="absolute"
        style={{
          top: 3,
          left: checked ? 21 : 3,
          width: 22,
          height: 22,
          borderRadius: 999,
          background: '#fff',
          boxShadow: '0 2px 6px rgba(0,0,0,.3)',
          transition: 'left .18s ease',
        }}
      />
    </button>
  )
}
