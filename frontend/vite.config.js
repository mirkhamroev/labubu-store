import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The Django backend runs on :8000; all `/api` calls are proxied to it so the
// browser only ever talks to the Vite origin (avoids CORS in dev).
//
// The proxy target is overridable via BACKEND_PROXY_TARGET so the same config
// works both on bare metal (localhost) and in Docker, where the backend is
// reachable at http://backend:8000 over the compose network.
const backendTarget = process.env.BACKEND_PROXY_TARGET || 'http://localhost:8000'

// GitHub Pages serves the project at https://<user>.github.io/labubu-store/,
// so the production build needs that sub-path as its base. Local dev stays at
// root ('/'). Overridable via BASE_PATH for other hosts.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? process.env.BASE_PATH || '/labubu-store/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: backendTarget,
        changeOrigin: true,
      },
    },
  },
}))
