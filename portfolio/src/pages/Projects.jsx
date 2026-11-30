import TechIcon from '../components/TechIcon'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/projects'
import { useApp } from '../context/AppContext'

export default function Projects() {
  const { lang, t } = useApp()
  return (
    <section style={{ paddingTop: 48 }}>
      <div className="wrap">
        <span className="mono">{t('projects_kicker')}</span>
        <h1 style={{ fontFamily: 'var(--head)', fontSize: 44, letterSpacing: -1.5, margin: '12px 0 8px' }}>{t('projects_title')}</h1>
        <p style={{ color: 'var(--muted)', maxWidth: 560 }}>{t('projects_sub')}</p>
        <div style={{ marginTop: 32 }}>
          {PROJECTS.map((p) => (
            <article className="project" key={p.slug}>
              <div className="project-num">{p.num}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0 }}>{p.title}</h3>
                  {p.status && (
                    <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.5, padding: '2px 8px', borderRadius: 4, background: 'rgba(255,180,0,0.12)', color: '#f5a623', border: '1px solid rgba(245,166,35,0.3)', textTransform: 'uppercase' }}>
                      {p.status[lang]}
                    </span>
                  )}
                </div>
                <p>{p.desc[lang]}</p>
                <div className="tags">{p.tags.map((tag) => <span className="tag" key={tag}><TechIcon name={tag} size={13} /><span>{tag}</span></span>)}</div>
              </div>
              <aside className="project-side">
                <h4>{t('highlights')}</h4>
                <ul>{p.highlights[lang].map((h) => <li key={h}>→ {h}</li>)}</ul>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <Link to={`/projects/${p.slug}`}>{t("view_details")}</Link>
                  {p.link && p.link !== "#" && (
                    <a href={p.link} target="_blank" rel="noreferrer" style={{ color: "var(--muted)", fontSize: 13, fontWeight: 500 }}>
                      {t("live_demo")}
                    </a>
                  )}
                </div>
              </aside>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
