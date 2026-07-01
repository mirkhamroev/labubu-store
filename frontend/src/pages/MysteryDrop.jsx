import MysteryBox from '../components/ui/MysteryBox'
import { useT } from '../i18n'

// Screen 04. The mechanic itself lives in the shared MysteryBox component so
// the desktop Home band can reuse it verbatim.
export default function MysteryDrop() {
  const t = useT()
  return (
    <div className="mx-auto flex flex-col items-center" style={{ maxWidth: 480, padding: '20px 16px 48px' }}>
      <div className="text-center" style={{ marginBottom: 24 }}>
        <div className="font-mono" style={{ fontSize: 12, letterSpacing: '.14em', color: 'var(--ink3)' }}>{t('mystery.eyebrow')}</div>
        <h1 className="font-display" style={{ fontSize: 32, fontWeight: 900, color: 'var(--ink)', marginTop: 6 }}>MYSTERY DROP</h1>
        <p style={{ color: 'var(--ink2)', fontSize: 14, marginTop: 8 }}>{t('mystery.subline')}</p>
      </div>
      <MysteryBox />
    </div>
  )
}
