// Hardcoded catalog data. The real backend catalog will replace this once
// seeded; until then these drive the whole UI.

// Image paths are built off Vite's deploy base ('/' in dev, '/labubu-store/'
// on GitHub Pages) so the public/images assets resolve under any sub-path.
const base = import.meta.env.BASE_URL

export const PRODUCTS = [
  { id: 'zuko', name: 'ZUKO', series: 'Кибер-Звери', rarity: 'secret', uzs: 890000, kzt: 38500, img: base + 'images/labubo10.png' },
  { id: 'nox', name: 'NOX', series: 'Теневой Лес', rarity: 'epic', uzs: 449000, kzt: 19500, img: base + 'images/labubo5.png' },
  { id: 'mimi', name: 'MIMI', series: 'Неон-Духи', rarity: 'rare', uzs: 299000, kzt: 13000, img: base + 'images/labubo2.png' },
  { id: 'pixo', name: 'PIXO', series: 'Неон-Духи', rarity: 'epic', uzs: 399000, kzt: 17300, img: base + 'images/labubo1.png' },
  { id: 'bubo', name: 'BUBO', series: 'Сахарный Череп', rarity: 'grail', uzs: 1290000, kzt: 56000, img: base + 'images/labubo7.png' },
  { id: 'vela', name: 'VELA', series: 'Лунный Клан', rarity: 'common', uzs: 149000, kzt: 6500, img: base + 'images/labubo6.png' },
  { id: 'kora', name: 'KORA', series: 'Теневой Лес', rarity: 'rare', uzs: 329000, kzt: 14300, img: base + 'images/labubo8.png' },
  { id: 'astra', name: 'ASTRA', series: 'Лунный Клан', rarity: 'epic', uzs: 479000, kzt: 20800, img: base + 'images/labubo9.png' },
]

export const SERIES = ['Кибер-Звери', 'Теневой Лес', 'Неон-Духи', 'Лунный Клан', 'Сахарный Череп']

export const MYSTERY_ODDS = [
  { rarity: 'rare', label: 'Редкий', pct: 60 },
  { rarity: 'epic', label: 'Эпик', pct: 30 },
  { rarity: 'secret', label: 'Секрет', pct: 8 },
  { rarity: 'grail', label: 'Грааль', pct: 2 },
]

// Rarity presentation table — colors are theme-independent.
export const RARITY = {
  common: { label: 'ОБЫЧНЫЙ', color: '#9CA3AF', bg: 'rgba(156,163,175,.18)' },
  rare: { label: 'РЕДКИЙ', color: '#38E1FF', bg: 'rgba(56,225,255,.16)' },
  epic: { label: 'ЭПИК', color: '#A78BFA', bg: 'rgba(124,92,255,.20)' },
  secret: { label: 'СЕКРЕТ', color: '#FFC83D', bg: 'rgba(255,200,61,.16)' },
  grail: { label: 'ГРААЛЬ', color: '#FF4D8D', bg: 'rgba(255,77,141,.16)' },
}

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)

// Weighted-random pick used by the Mystery Drop.
export function pickMysteryProduct() {
  const roll = Math.random() * 100
  let acc = 0
  let wonRarity = MYSTERY_ODDS[MYSTERY_ODDS.length - 1].rarity
  for (const o of MYSTERY_ODDS) {
    acc += o.pct
    if (roll <= acc) {
      wonRarity = o.rarity
      break
    }
  }
  const pool = PRODUCTS.filter((p) => p.rarity === wonRarity)
  const fallback = PRODUCTS.filter((p) => p.rarity === 'epic')
  const list = pool.length ? pool : fallback.length ? fallback : PRODUCTS
  return list[Math.floor(Math.random() * list.length)]
}
