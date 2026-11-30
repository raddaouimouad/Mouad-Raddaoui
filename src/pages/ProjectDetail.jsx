import { useEffect, useState } from 'react'
import TechIcon from '../components/TechIcon'
import { Link, useParams, Navigate } from 'react-router-dom'
import { PROJECTS } from '../data/projects'
import { useApp } from '../context/AppContext'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { lang, t } = useApp()
  const [zoomedSlug, setZoomedSlug] = useState(null)
  const project = PROJECTS.find((p) => p.slug === slug)
  const zoomed = zoomedSlug === slug

  useEffect(() => {
    if (!zoomed) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedSlug(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomed])

  if (!project) return <Navigate to="/404" replace />

  const previewHost = project.link
    ? project.link.replace(/^https?:\/\//, '').split('/')[0]
    : project.slug

  return (
    <section style={{ paddingTop: 48 }}>
      <div className="wrap">
        <Link to="/projects" style={{ color: 'var(--muted)', fontSize: 14 }}>{t('back_projects')}</Link>
        <div className="project-detail-grid">
          <div className="project-detail-main">
            <div>
              <span className="mono">// {project.num} — {project.year}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', margin: '12px 0' }}>
                <h1 style={{ fontFamily: 'var(--head)', fontSize: 44, letterSpacing: -1.5, lineHeight: 1.1, margin: 0 }}>{project.title}</h1>
                {project.status && (
                  <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 0.5, padding: '3px 10px', borderRadius: 5, background: 'rgba(255,180,0,0.12)', color: '#f5a623', border: '1px solid rgba(245,166,35,0.3)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    {project.status[lang]}
                  </span>
                )}
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 17 }}>{project.longDesc[lang]}</p>
              <div className="tags" style={{ marginTop: 20 }}>{project.tags.map((tag) => <span className="tag" key={tag}><TechIcon name={tag} size={13} /><span>{tag}</span></span>)}</div>
            </div>
            <div className="project-side" style={{ marginTop: 32 }}>
              <h4>{t('highlights')}</h4>
              <ul>{project.highlights[lang].map((h) => <li key={h}>→ {h}</li>)}</ul>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer">{t('live_demo')}</a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">{t('github')}</a>
                )}
                {!project.link && !project.github && project.status && (
                  <span style={{ color: 'var(--muted)', fontSize: 14 }}>🔧 {project.status[lang]} — links available soon.</span>
                )}
              </div>
            </div>
            <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="btn btn-solid" to="/contact">{t('discuss')}</Link>
              <Link className="btn btn-ghost" to="/">{t('back_home')}</Link>
            </div>
          </div>

          {project.image && (
            <div className="project-detail-media">
              <div className="project-shot">
                <div className="project-shot-head">
                  <div className="project-shot-dots">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                  <span className="project-shot-url">{previewHost}</span>
                </div>
                <button
                  type="button"
                  className="project-shot-img-btn"
                  onClick={() => setZoomedSlug(slug)}
                  aria-label={`Zoom ${project.title} screenshot`}
                >
                  <img
                    className="project-shot-img"
                    src={project.image}
                    alt={`${project.title} screenshot`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {zoomed && project.image && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot preview`}
          onClick={() => setZoomedSlug(null)}
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setZoomedSlug(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <img src={project.image} alt={`${project.title} screenshot`} />
          </div>
        </div>
      )}
    </section>
  )
}
