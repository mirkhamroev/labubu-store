import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api, { tokens } from '../lib/api'

// Auth state. Tokens are the source of truth in localStorage (via lib/api);
// this store persists the `user` object for instant UI and exposes the async
// login/register/logout actions wired to the Django backend.
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      accessToken: tokens.access,

      isAuthenticated: () => Boolean(tokens.access),

      async login({ username, password }) {
        const { data } = await api.post('/auth/login/', { username, password })
        tokens.set({ access: data.access, refresh: data.refresh })
        set({ user: data.user ?? null, accessToken: data.access })
        return data
      },

      async register({ username, phone, password, country }) {
        const { data } = await api.post('/auth/register/', {
          username,
          phone,
          password,
          country,
        })
        tokens.set({ access: data.access, refresh: data.refresh })
        set({ user: data.user ?? null, accessToken: data.access })
        return data
      },

      logout() {
        tokens.clear()
        set({ user: null, accessToken: null })
      },
    }),
    { name: 'labubo-auth', partialize: (s) => ({ user: s.user }) },
  ),
)
