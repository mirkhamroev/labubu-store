import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { translations, LANGUAGES } from './translations'

export { LANGUAGES }

const DEFAULT = 'ru'

function applyLang(lang) {
  document.documentElement.lang = lang
}

// Language store. Persists the choice and mirrors it onto <html lang>.
export const useLangStore = create(
  persist(
    (set) => ({
      lang: DEFAULT,
      setLang: (lang) => {
        applyLang(lang)
        set({ lang })
      },
    }),
    {
      name: 'labubo-lang',
      onRehydrateStorage: () => (state) => {
        if (state) applyLang(state.lang)
      },
    },
  ),
)

// Interpolates `{var}` tokens from `vars`.
function interpolate(str, vars) {
  if (!vars) return str
  return str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m))
}

// Look up a key in the active language, falling back to ru, then the key.
export function translate(lang, key, vars) {
  const dict = translations[lang] || translations[DEFAULT]
  const value = dict[key] ?? translations[DEFAULT][key] ?? key
  return interpolate(value, vars)
}

// Hook returning a reactive `t(key, vars)` bound to the current language.
export function useT() {
  const lang = useLangStore((s) => s.lang)
  const t = (key, vars) => translate(lang, key, vars)
  t.lang = lang
  return t
}

// Language-aware pluralization for the small number of counted nouns.
// Falls back to a simple "{n} {word}" for languages without count-based forms.
export function pluralItems(n, lang) {
  if (lang === 'ru') {
    const mod10 = n % 10
    const mod100 = n % 100
    let word = 'товаров'
    if (mod10 === 1 && mod100 !== 11) word = 'товар'
    else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) word = 'товара'
    return `${n} ${word}`
  }
  if (lang === 'en') return `${n} ${n === 1 ? 'item' : 'items'}`
  if (lang === 'uz') return `${n} mahsulot`
  if (lang === 'kk') return `${n} тауар`
  return `${n}`
}
