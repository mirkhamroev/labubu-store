import { useMemo, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import { PRODUCTS, SERIES, RARITY } from '../data/products'
import { useCurrencyStore } from '../store/currencyStore'
import ProductCard from '../components/ui/ProductCard'
import { SearchIcon } from '../components/ui/Icons'
import { useT } from '../i18n'

const RARITIES = ['common', 'rare', 'epic', 'secret', 'grail']

function useFiltered({ query, series, rarities, sortPriceAsc }) {
  return useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.series.toLowerCase().includes(q)
      const matchesSeries = series.length === 0 || series.includes(p.series)
      const matchesRarity = rarities.length === 0 || rarities.includes(p.rarity)
      return matchesQuery && matchesSeries && matchesRarity
    })
    if (sortPriceAsc != null) {
      list = [...list].sort((a, b) => (sortPriceAsc ? a.uzs - b.uzs : b.uzs - a.uzs))
    }
    return list
  }, [query, series, rarities, sortPriceAsc])
}

/* -------------------------------------------------------------------------- */
/* Mobile                                                                     */
/* -------------------------------------------------------------------------- */
function MobileCatalog() {
  const t = useT()
  const [query, setQuery] = useState('')
  const [series, setSeries] = useState([]) // [] = Все
  const [rarities, setRarities] = useState([])
  const [priceDesc, setPriceDesc] = useState(null)

  const list = useFiltered({ query, series, rarities, sortPriceAsc: priceDesc == null ? null : !priceDesc })

  const toggle = (arr, setArr, v) =>
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  return (
    <div>
      <div
        className="sticky top-0 z-30"
        style={{ background: 'var(--bar)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', padding: '12px 16px', borderBottom: '1px solid var(--line)' }}
      >
        <div className="flex items-baseline justify-between">
          <h1 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)' }}>{t('catalog.title')}</h1>
          <span style={{ color: 'var(--ink3)', fontSize: 13 }}>{list.length} {t('common.goods')}</span>
        </div>

        <div className="flex items-center gap-2" style={{ marginTop: 10, background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 12, padding: '9px 12px' }}>
          <SearchIcon size={18} style={{ color: 'var(--ink3)' }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('catalog.search')}
            className="flex-1 bg-transparent outline-none"
            style={{ color: 'var(--ink)', fontSize: 14 }}
          />
        </div>

        {/* Series chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ marginTop: 10 }}>
          <Chip active={series.length === 0} onClick={() => setSeries([])}>{t('common.all')}</Chip>
          {SERIES.map((s) => (
            <Chip key={s} active={series.includes(s)} onClick={() => toggle(series, setSeries, s)}>{s}</Chip>
          ))}
        </div>

        {/* Rarity chips + price sort */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ marginTop: 8 }}>
          {RARITIES.map((r) => (
            <Chip key={r} active={rarities.includes(r)} color={RARITY[r].color} onClick={() => toggle(rarities, setRarities, r)}>
              {t(`rarity.${r}`)}
            </Chip>
          ))}
          <Chip active={priceDesc != null} onClick={() => setPriceDesc(priceDesc == null ? true : priceDesc ? false : null)}>
            {t('common.price')} {priceDesc === false ? '↑' : '↓'}
          </Chip>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3" style={{ padding: 16 }}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} figureHeight={120} />
        ))}
      </div>
    </div>
  )
}

function Chip({ active, color, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="shrink-0 font-mono"
      style={{
        fontSize: 11,
        letterSpacing: '.04em',
        padding: '7px 13px',
        borderRadius: 999,
        whiteSpace: 'nowrap',
        color: active ? '#fff' : color || 'var(--ink2)',
        background: active ? (color || 'var(--accent)') : 'transparent',
        border: `1px solid ${active ? 'transparent' : color ? `${color}55` : 'var(--line)'}`,
      }}
    >
      {children}
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/* Desktop                                                                    */
/* -------------------------------------------------------------------------- */
function DesktopCatalog() {
  const t = useT()
  const currency = useCurrencyStore((s) => s.currency)
  const [series, setSeries] = useState(['Кибер-Звери'])
  const [rarities, setRarities] = useState([])
  const [sort, setSort] = useState('popular')

  const sortPriceAsc = sort === 'price-asc' ? true : sort === 'price-desc' ? false : null
  const list = useFiltered({ query: '', series, rarities, sortPriceAsc })

  const toggle = (arr, setArr, v) =>
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  const max = currency === 'UZS' ? '1 500 000 сум' : '65 000 ₸'
  const min = currency === 'UZS' ? '0 сум' : '0 ₸'

  return (
    <div className="flex" style={{ gap: 32, padding: '28px 0' }}>
      {/* Sidebar */}
      <aside
        className="sticky shrink-0 overflow-y-auto no-scrollbar"
        style={{ width: 248, top: 90, height: 'calc(100vh - 110px)' }}
      >
        <h2 className="font-display" style={{ fontSize: 20, fontWeight: 800, marginBottom: 18, color: 'var(--ink)' }}>{t('catalog.filters')}</h2>

        <FilterGroup title={t('catalog.series')}>
          {SERIES.map((s) => (
            <label key={s} className="flex items-center gap-2 cursor-pointer" style={{ padding: '6px 0', color: 'var(--ink2)', fontSize: 14 }}>
              <input type="checkbox" checked={series.includes(s)} onChange={() => toggle(series, setSeries, s)} style={{ accentColor: '#7C5CFF', width: 16, height: 16 }} />
              {s}
            </label>
          ))}
        </FilterGroup>

        <FilterGroup title={t('catalog.rarity')}>
          <div className="flex flex-wrap gap-2">
            {RARITIES.map((r) => (
              <Chip key={r} active={rarities.includes(r)} color={RARITY[r].color} onClick={() => toggle(rarities, setRarities, r)}>
                {t(`rarity.${r}`)}
              </Chip>
            ))}
          </div>
        </FilterGroup>

        <FilterGroup title={t('common.price')}>
          <input type="range" min="0" max="100" defaultValue="70" style={{ width: '100%', accentColor: '#7C5CFF' }} />
          <div className="flex justify-between font-mono" style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 6 }}>
            <span>{min}</span>
            <span>{max}</span>
          </div>
        </FilterGroup>

        <button className="w-full" style={{ marginTop: 18, background: 'var(--accent)', color: '#fff', fontWeight: 700, borderRadius: 14, padding: '12px', boxShadow: 'var(--btn-shadow)' }}>{t('common.apply')}</button>
      </aside>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
          <div className="flex items-baseline gap-3">
            <h1 className="font-display" style={{ fontSize: 32, fontWeight: 800, color: 'var(--ink)' }}>{t('catalog.title')}</h1>
            <span style={{ color: 'var(--ink3)', fontSize: 14 }}>{list.length} {t('common.goods')}</span>
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--ink)', borderRadius: 12, padding: '9px 14px', fontSize: 14 }}
          >
            <option value="popular">{t('catalog.sort_popular')}</option>
            <option value="price-asc">{t('catalog.sort_asc')}</option>
            <option value="price-desc">{t('catalog.sort_desc')}</option>
          </select>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

function FilterGroup({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--ink3)', marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  )
}

export default function Catalog() {
  const isMobile = useIsMobile()
  return isMobile ? <MobileCatalog /> : <DesktopCatalog />
}
