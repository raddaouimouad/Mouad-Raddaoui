import { NavLink, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { PROFILE } from '../data/projects'
import {
  TbHome,
  TbUser,
  TbBriefcase,
  TbStack2,
  TbMail,
  TbArrowNarrowUp,
  TbBrandGithub,
  TbBrandLinkedin,
  TbFileDownload
} from 'react-icons/tb'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const { lang, t } = useApp()

  const navLinks = [
    { to: '/', label: t('nav_home'), icon: TbHome, end: true },
    { to: '/about', label: t('nav_about'), icon: TbUser },
    { to: '/projects', label: t('nav_projects'), icon: TbBriefcase },
    { to: '/stack', label: t('nav_stack'), icon: TbStack2 },
    { to: '/contact', label: t('nav_contact'), icon: TbMail },
  ]

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand-col">
            <Link className="logo" to="/">M<span>.</span>Raddaoui</Link>
            <p className="foot-role">{PROFILE.title[lang]} — {PROFILE.location}</p>
            <div className="foot-social">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="foot-social-link">
                <TbBrandGithub size={15} /> <span>GitHub</span> ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="foot-social-link">
                <TbBrandLinkedin size={15} /> <span>LinkedIn</span> ↗
              </a>
              <a href={PROFILE.cv} download className="foot-social-link">
                <TbFileDownload size={15} /> <span>{t('about_download_cv')}</span>
              </a>
            </div>
          </div>

          <div className="foot-nav-col">
            <span className="mono foot-col-heading">// Navigation</span>
            <nav className="foot-links" aria-label="Footer Navigation">
              {navLinks.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) => `foot-nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon className="foot-link-icon" size={15} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="foot-bottom">
          <div className="foot-bottom-meta">
            <span>© {currentYear} {PROFILE.name}</span>
            <span className="foot-dot" aria-hidden="true">·</span>
            <span className="foot-built-tag">{t('footer_built')}</span>
          </div>
          <div className="foot-bottom-right">
            <a href={`mailto:${PROFILE.email}`} className="mono foot-email">{PROFILE.email}</a>
            <button
              className="toggle-btn foot-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label={t('footer_top')}
            >
              <TbArrowNarrowUp size={15} />
              <span>{t('footer_top')}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
