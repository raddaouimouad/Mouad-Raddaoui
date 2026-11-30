import TechIcon from '../components/TechIcon'
import { Link } from 'react-router-dom'
import { PROJECTS, SKILLS, PROFILE } from '../data/projects'
import { useApp } from '../context/AppContext'

export default function Home() {
  const { lang, t } = useApp()
  const featuredProjects = PROJECTS.slice(0, 3)
  return (
    <>
      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <span className="mono">{t('hero_kicker')}</span>
            <h1>{t('hero_title_1')} <em>{t('hero_title_2')}</em></h1>
            <p className="lead">{t('hero_lead')}</p>
            <div className="hero-actions">
              <Link className="btn btn-solid" to="/projects">{t('hero_cta_projects')}</Link>
              <Link className="btn btn-ghost" to="/about">{t('nav_about')}</Link>
              <a className="btn btn-ghost" href={PROFILE.cv} download>{t('about_download_cv')}</a>
            </div>
            <div className="hero-actions" style={{ marginTop: 12 }}>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" style={{ color: 'var(--violet)', fontWeight: 600, fontSize: 14 }}>GitHub ↗</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--violet)', fontWeight: 600, fontSize: 14 }}>LinkedIn ↗</a>
              <Link to="/contact" style={{ color: 'var(--muted)', fontSize: 14 }}>{t('hero_cta_contact')} →</Link>
            </div>
          </div>
          <div className="terminal" aria-label="Code preview">
            <div className="term-head"><span className="dot" /><span className="dot" /><span className="dot" /><span>developer.js</span></div>
            <div className="term-body">
              <span className="c">{t('whoami_comment')}</span><br />
              <span className="k">const</span> dev = {'{'}<br />
              &nbsp;&nbsp;name: <span className="s">&quot;{PROFILE.name}&quot;</span>,<br />
              &nbsp;&nbsp;role: <span className="s">&quot;{t('whoami_role')}&quot;</span>,<br />
              &nbsp;&nbsp;stack: [<span className="s">&quot;React&quot;, &quot;Node.js&quot;, &quot;MongoDB&quot;</span>],<br />
              &nbsp;&nbsp;focus: <span className="s">&quot;{t('whoami_focus')}&quot;</span>,<br />
              &nbsp;&nbsp;available: <span className="s">&quot;true&quot;</span>,<br />
              {'}'};<br />
              <span className="c">{t('whoami_status')}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="carousel" aria-label="Skills carousel">
        <div className="wrap carousel-label"><span className="mono">{t('carousel_label')}</span></div>
        <div className="carousel-row"><div className="carousel-track">{[...SKILLS, ...SKILLS].map((s, i) => <span className="skill-pill" key={i}><TechIcon name={s} size={15} /><span>{s}</span></span>)}</div></div>
        <div className="carousel-row"><div className="carousel-track reverse">{[...SKILLS].reverse().concat([...SKILLS].reverse()).map((s, i) => <span className="skill-pill dim" key={i}><TechIcon name={s} size={15} /><span>{s}</span></span>)}</div></div>
      </div>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div><span className="mono">{t('featured_kicker')}</span><h2>{t('featured_title')}</h2></div>
            <p>{t('featured_preview')} <Link to="/projects" style={{ color: 'var(--accent)', fontWeight: 600 }}>{t('featured_open')}</Link></p>
          </div>
          {featuredProjects.map((p) => (
            <article className="project" key={p.slug}>
              <div className="project-num">{p.num}</div>
              <div>
                <h3>{p.title}</h3>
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
          <div style={{ marginTop: 8 }}>
            <Link className="btn btn-ghost" to="/projects">{t('featured_all')}</Link>
            {' '}
            <Link className="btn btn-ghost" to="/stack">{t('featured_stack')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
