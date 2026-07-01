import { useIsMobile } from '../../hooks/useIsMobile'
import MobileLayout from './MobileLayout'
import DesktopLayout from './DesktopLayout'

// Picks the layout wrapper based on the 768px breakpoint. Routes render the
// same page components inside either shell.
export default function AppShell({ children }) {
  const isMobile = useIsMobile()
  const Layout = isMobile ? MobileLayout : DesktopLayout
  return <Layout>{children}</Layout>
}
