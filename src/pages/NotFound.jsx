import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function NotFound() {
  const { t } = useApp()
  return (
    <section style={{ paddingTop: 80, textAlign: 'center' }}>
      <div className="wrap">
        <span className="mono">{t('notfound_kicker')}</span>
        <h1 style={{ fontFamily: 'var(--head)', fontSize: 56, letterSpacing: -2 }}>{t('notfound_title')}</h1>
        <p style={{ color: 'var(--muted)' }}>{t('notfound_sub')}</p>
        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Link className="btn btn-solid" to="/">{t('back_home')}</Link>
        </div>
      </div>
    </section>
  )
}
