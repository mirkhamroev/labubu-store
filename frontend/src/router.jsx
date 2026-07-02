import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import { useIsMobile } from './hooks/useIsMobile'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import MysteryDrop from './pages/MysteryDrop'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Account from './pages/Account'
import Settings from './pages/Settings'
import About from './pages/About'
import Login from './pages/Login'
import Register from './pages/Register'

// Settings is a mobile-only surface — on the web its controls (theme, language,
// currency) live in the top bar, so /settings redirects to Account on desktop.
// The guard is its own component so each page's hook order stays stable when the
// viewport crosses the mobile breakpoint.
function SettingsRoute() {
  const isMobile = useIsMobile()
  return isMobile ? <Settings /> : <Navigate to="/account" replace />
}

// All routes are client-side and rendered inside the responsive AppShell.
// Auth screens render bare (no nav chrome).
export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<AppShell><Home /></AppShell>} />
      <Route path="/catalog" element={<AppShell><Catalog /></AppShell>} />
      <Route path="/product/:id" element={<AppShell><ProductDetail /></AppShell>} />
      <Route path="/mystery" element={<AppShell><MysteryDrop /></AppShell>} />
      <Route path="/cart" element={<AppShell><Cart /></AppShell>} />
      <Route path="/checkout" element={<AppShell><Checkout /></AppShell>} />
      <Route path="/account" element={<AppShell><Account /></AppShell>} />
      <Route path="/settings" element={<AppShell><SettingsRoute /></AppShell>} />
      <Route path="/about" element={<AppShell><About /></AppShell>} />
      <Route path="*" element={<AppShell><Home /></AppShell>} />
    </Routes>
  )
}
