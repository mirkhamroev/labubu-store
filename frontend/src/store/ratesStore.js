import { create } from 'zustand'

// Cached exchange rates fetched from the backend on app load. Product prices
// stay hardcoded for now, so these are informational until catalog pricing is
// wired to the API — but fetching them proves the backend link and lets the
// currency layer switch to server-driven conversion later.
export const useRatesStore = create((set) => ({
  rates: {}, // { UZS: number, KZT: number } — minor units per 1 USD
  loaded: false,
  setRates: (list) => {
    const rates = {}
    for (const r of list || []) rates[r.currency] = Number(r.rate_to_usd)
    set({ rates, loaded: true })
  },
}))
