import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Formats the correct price for the active currency with the right suffix.
// Product records carry both `uzs` and `kzt`; callers pass both.
export const useCurrencyStore = create(
  persist(
    (set, get) => ({
      currency: 'UZS', // 'UZS' | 'KZT'
      setCurrency: (currency) => set({ currency }),
      format: (uzs, kzt) => {
        const isUzs = get().currency === 'UZS'
        const n = isUzs ? uzs : kzt
        const value = Math.round(Number(n) || 0).toLocaleString('ru-RU')
        return `${value}${isUzs ? ' сум' : ' ₸'}`
      },
    }),
    { name: 'labubo-currency' },
  ),
)
