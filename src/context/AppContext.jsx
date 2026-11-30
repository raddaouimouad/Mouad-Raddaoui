import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio-lang-v2') || 'fr')
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')

  useEffect(() => { localStorage.setItem('portfolio-lang-v2', lang); localStorage.removeItem('portfolio-lang'); document.documentElement.lang = lang }, [lang])
  useEffect(() => { localStorage.setItem('portfolio-theme', theme); document.documentElement.dataset.theme = theme }, [theme])

  const t = (key) => translations[lang]?.[key] || translations.fr[key] || key
  const toggleLang = () => setLang(lang === 'en' ? 'fr' : 'en')
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  return <AppContext.Provider value={{ lang, setLang, toggleLang, theme, setTheme, toggleTheme, t }}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
