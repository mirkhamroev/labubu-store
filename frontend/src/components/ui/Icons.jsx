// Lightweight inline-SVG icon set (no icon library). Every icon inherits
// `currentColor` and accepts size + className. Icons are decorative — the host
// button/link carries the accessible name — so they're aria-hidden by default.
const S = ({ children, size = 22, className = '', stroke = 2, fill = 'none', ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
)

export const HomeIcon = (p) => (
  <S {...p}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V21h14V9.5" />
  </S>
)
export const GridIcon = (p) => (
  <S {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </S>
)
export const GiftIcon = (p) => (
  <S {...p}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M5 12v9h14v-9M12 8v13" />
    <path d="M12 8S9 3 6.5 4.5 8 8 12 8Zm0 0s3-5 5.5-3.5S16 8 12 8Z" />
  </S>
)
export const CartIcon = (p) => (
  <S {...p}>
    <circle cx="9" cy="20" r="1.4" />
    <circle cx="18" cy="20" r="1.4" />
    <path d="M2 3h3l2.4 12.4a1.5 1.5 0 0 0 1.5 1.2h8.3a1.5 1.5 0 0 0 1.5-1.2L21.5 7H6" />
  </S>
)
export const UserIcon = (p) => (
  <S {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </S>
)
export const HeartIcon = ({ filled, ...p }) => (
  <S {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 21s-7.5-4.7-10-9.3C.6 8.4 2 4.8 5.5 4.8c2 0 3.4 1.2 4.5 2.7 1.1-1.5 2.5-2.7 4.5-2.7 3.5 0 4.9 3.6 3.5 6.9C19.5 16.3 12 21 12 21Z" />
  </S>
)
export const SearchIcon = (p) => (
  <S {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </S>
)
export const ShareIcon = (p) => (
  <S {...p}>
    <path d="M12 15V3M8 7l4-4 4 4" />
    <path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" />
  </S>
)
export const BackIcon = (p) => (
  <S {...p}>
    <path d="M15 5l-7 7 7 7" />
  </S>
)
export const SunIcon = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
  </S>
)
export const MoonIcon = (p) => (
  <S {...p}>
    <path d="M21 12.5A8.5 8.5 0 1 1 11.5 3 6.5 6.5 0 0 0 21 12.5Z" />
  </S>
)
export const PlusIcon = (p) => (
  <S {...p}>
    <path d="M12 5v14M5 12h14" />
  </S>
)
export const MinusIcon = (p) => (
  <S {...p}>
    <path d="M5 12h14" />
  </S>
)
export const TrashIcon = (p) => (
  <S {...p}>
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
  </S>
)
export const CloseIcon = (p) => (
  <S {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </S>
)
export const StoreIcon = (p) => (
  <S {...p}>
    <path d="M4 9h16l-1-4H5L4 9Z" />
    <path d="M5 9v11h14V9M9 20v-6h6v6" />
  </S>
)
export const LockerIcon = (p) => (
  <S {...p}>
    <rect x="5" y="3" width="14" height="18" rx="1.5" />
    <path d="M9 7h1M9 12h1M9 17h1" />
    <path d="M14 3v18" />
  </S>
)
export const GearIcon = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 2.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 7 2.6h.1A1.6 1.6 0 0 0 8.2 1a2 2 0 1 1 4 0v.1A1.6 1.6 0 0 0 15 2.6a1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7h.1a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.4 1Z" />
  </S>
)
export const StarIcon = ({ filled = true, ...p }) => (
  <S {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.2l1-5.9L3.5 9.2l5.9-.8L12 3Z" />
  </S>
)
export const PinIcon = (p) => (
  <S {...p}>
    <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </S>
)
export const CheckIcon = (p) => (
  <S {...p}>
    <path d="M20 6 9 17l-5-5" />
  </S>
)
export const TruckIcon = (p) => (
  <S {...p}>
    <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="1.6" />
    <circle cx="17" cy="18" r="1.6" />
  </S>
)
export const TelegramIcon = ({ size = 22, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
    <path d="M21.9 4.3 18.7 19.4c-.24 1.06-.87 1.32-1.76.82l-4.86-3.58-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.94 9-8.13c.4-.35-.08-.54-.6-.2L6.6 12.9l-4.8-1.5c-1.04-.32-1.06-1.04.22-1.54L20.55 2.6c.87-.32 1.63.2 1.35 1.7Z" />
  </svg>
)
export const InstagramIcon = (p) => (
  <S {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </S>
)
export const BellIcon = (p) => (
  <S {...p}>
    <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </S>
)
export const LogoutIcon = (p) => (
  <S {...p}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
  </S>
)
export const GoogleIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <path fill="#4285F4" d="M22.5 12.2c0-.7-.06-1.4-.18-2.06H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.55c2.08-1.92 3.25-4.75 3.25-7.84Z" />
    <path fill="#34A853" d="M12 23c2.95 0 5.43-.98 7.24-2.65l-3.55-2.7c-.98.66-2.24 1.05-3.69 1.05-2.84 0-5.25-1.92-6.11-4.5H2.24v2.78A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.89 14.2a6.6 6.6 0 0 1 0-4.2V7.22H2.24a11 11 0 0 0 0 9.56l3.65-2.58Z" />
    <path fill="#EA4335" d="M12 5.5c1.6 0 3.04.55 4.17 1.63l3.13-3.13C17.42 2.18 14.95 1.2 12 1.2A11 11 0 0 0 2.24 7.22L5.89 10c.86-2.58 3.27-4.5 6.11-4.5Z" />
  </svg>
)
