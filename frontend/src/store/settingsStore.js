import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// App-wide default preferences the user can set once and reuse. The default
// location seeds the checkout flow; notification flags are demo toggles.
export const useSettingsStore = create(
  persist(
    (set) => ({
      defaultFulfillment: 'branch', // 'branch' | 'postamat'
      defaultCity: 'Ташкент',
      defaultLocationId: 'tk1',

      notifyDrops: true,
      notifyOrders: true,
      newsletter: false,

      update: (fields) => set((state) => ({ ...state, ...fields })),
    }),
    { name: 'labubo-settings' },
  ),
)
