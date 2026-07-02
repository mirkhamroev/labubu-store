import axios from 'axios'

// Token storage helpers. Tokens live in localStorage so a page refresh keeps
// the session; the auth store mirrors them for reactive UI.
const ACCESS_KEY = 'labubo-access'
const REFRESH_KEY = 'labubo-refresh'

export const tokens = {
  get access() {
    return localStorage.getItem(ACCESS_KEY)
  },
  get refresh() {
    return localStorage.getItem(REFRESH_KEY)
  },
  set({ access, refresh }) {
    if (access) localStorage.setItem(ACCESS_KEY, access)
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh)
  },
  clear() {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
  },
}

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach the bearer token to every request.
api.interceptors.request.use((config) => {
  const t = tokens.access
  if (t) config.headers.Authorization = `Bearer ${t}`
  return config
})

// On 401, try one silent refresh; if that fails, clear tokens and bounce to
// login. A module-level promise coalesces concurrent refreshes.
let refreshing = null

async function doRefresh() {
  const refresh = tokens.refresh
  if (!refresh) throw new Error('no refresh token')
  const { data } = await axios.post('/api/auth/refresh/', { refresh })
  tokens.set({ access: data.access, refresh: data.refresh })
  return data.access
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config
    const status = error.response?.status
    // Never try to refresh the refresh call itself.
    const isAuthCall = original?.url?.includes('/auth/')
    if (status === 401 && !original._retry && !isAuthCall && tokens.refresh) {
      original._retry = true
      try {
        refreshing = refreshing || doRefresh()
        const access = await refreshing
        refreshing = null
        original.headers.Authorization = `Bearer ${access}`
        return api(original)
      } catch (e) {
        refreshing = null
        tokens.clear()
        if (window.location.pathname !== '/login') {
          window.location.assign('/login')
        }
        return Promise.reject(e)
      }
    }
    return Promise.reject(error)
  },
)

export default api
