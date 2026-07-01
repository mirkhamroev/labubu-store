import { useEffect } from 'react'
import AppRouter from './router'
import api from './lib/api'
import { useRatesStore } from './store/ratesStore'
import { useThemeStore } from './store/themeStore'

export default function App() {
  const setRates = useRatesStore((s) => s.setRates)
  // Touch the theme store so the persisted theme is applied on first paint.
  useThemeStore((s) => s.theme)

  useEffect(() => {
    // Fetch cached exchange rates on load; silently ignore failures and keep
    // the hardcoded prices (no error surfaced to the user).
    api
      .get('/payments/exchange-rates/')
      .then(({ data }) => setRates(data))
      .catch(() => {})
  }, [setRates])

  return <AppRouter />
}
