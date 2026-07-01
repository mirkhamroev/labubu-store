import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Applies/removes the `.light` class on <html>. `.dark` stays on for clarity.
function applyTheme(theme) {
  const root = document.documentElement
  root.classList.toggle('light', theme === 'light')
  root.classList.toggle('dark', theme === 'dark')
}

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'dark', // 'dark' | 'light'
      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark'
        applyTheme(next)
        set({ theme: next })
      },
    }),
    {
      name: 'labubo-theme',
      // Re-apply the persisted theme to the DOM once the store rehydrates.
      onRehydrateStorage: () => (state) => {
        if (state) applyTheme(state.theme)
      },
    },
  ),
)
