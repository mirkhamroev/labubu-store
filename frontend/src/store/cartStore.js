import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Cart is the primary source of truth for UI speed; it's synced to the backend
// only at checkout. Each line stores both currency snapshots so the currency
// toggle reprices instantly without a lookup.
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [], // [{ product, qty, unitPriceUzs, unitPriceKzt }]

      addItem: (product, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id ? { ...i, qty: i.qty + qty } : i,
              ),
            }
          }
          return {
            items: [
              ...state.items,
              { product, qty, unitPriceUzs: product.uzs, unitPriceKzt: product.kzt },
            ],
          }
        }),

      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((i) => i.product.id !== productId) })),

      updateQty: (productId, qty) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.product.id === productId ? { ...i, qty: Math.max(0, qty) } : i))
            .filter((i) => i.qty > 0),
        })),

      clear: () => set({ items: [] }),

      count: () => get().items.reduce((sum, i) => sum + i.qty, 0),

      total: (currency) =>
        get().items.reduce(
          (sum, i) => sum + i.qty * (currency === 'UZS' ? i.unitPriceUzs : i.unitPriceKzt),
          0,
        ),
    }),
    { name: 'labubo-cart' },
  ),
)
