import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { lang, toggleLang, theme, toggleTheme, t } = useApp()
  const close = () => setOpen(false)
  const linkClass = ({ isActive }) => isActive ? 'active' : ''

  return (
    <nav>
      <div className="wrap nav-in">
        <Link className="logo" to="/" onClick={close}>M<span>.</span>Raddaoui</Link>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end className={linkClass} onClick={close}>{t('nav_home')}</NavLink>
          <NavLink to="/about" className={linkClass} onClick={close}>{t('nav_about')}</NavLink>
          <NavLink to="/projects" className={linkClass} onClick={close}>{t('nav_projects')}</NavLink>
          <NavLink to="/stack" className={linkClass} onClick={close}>{t('nav_stack')}</NavLink>
          <NavLink to="/contact" className={linkClass} onClick={close}>{t('nav_contact')}</NavLink>
        </div>
        <div className="toggles">
          <button className="toggle-btn" onClick={toggleLang} aria-label="Toggle language EN/FR" title="EN / FR">
            <span className={lang === 'en' ? 'active' : ''}>EN</span><span className="sep">|</span><span className={lang === 'fr' ? 'active' : ''}>FR</span>
          </button>
          <button className="toggle-btn" onClick={toggleTheme} aria-label="Toggle theme" title={theme === 'dark' ? 'Dark' : 'Light'}>
            {theme === 'dark' ? '☾ Dark' : '☀ Light'}
          </button>
          <Link className="nav-cta" to="/contact" onClick={close}>{t('nav_hire')}</Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">Menu</button>
        </div>
      </div>
    </nav>
  )
}
