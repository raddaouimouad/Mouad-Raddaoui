import { STACK, SKILLS } from '../data/projects'
import { Link } from 'react-router-dom'
import { TbLayout, TbServer, TbDatabase, TbTerminal2 } from 'react-icons/tb'
import { useApp } from '../context/AppContext'
import TechIcon from '../components/TechIcon'

const STACK_ICONS = [TbLayout, TbServer, TbDatabase, TbTerminal2]

export default function Stack() {
  const { lang, t } = useApp()
  return (
    <section style={{ paddingTop: 48 }}>
      <div className="wrap">
        <span className="mono">{t('stack_kicker')}</span>
        <h1 style={{ fontFamily: 'var(--head)', fontSize: 44, letterSpacing: -1.5, margin: '12px 0 8px' }}>{t('stack_title')}</h1>
        <p style={{ color: 'var(--muted)', maxWidth: 560 }}>{t('stack_sub')}</p>
        <div className="stack-grid" style={{ marginTop: 32 }}>
          {STACK.map((s, idx) => {
            const title = typeof s.title === 'object' ? (s.title[lang] || s.title.en) : s.title
            const Icon = STACK_ICONS[idx % STACK_ICONS.length]
            return (
              <div className="stack-card" key={title}>
                <div className="stack-card-head">
                  <div className="stack-card-icon">
                    <Icon size={20} />
                  </div>
                  <div className="stack-card-title">
                    <span className="mono stack-card-num">0{idx + 1}</span>
                    <h3>{title}</h3>
                  </div>
                  <span className="mono stack-card-count">{s.tags.length}</span>
                </div>
                <p>{s.desc[lang]}</p>
                <div className="tags">
                  {s.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      <TechIcon name={tag} size={14} />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <div className="project-side stack-skills" style={{ marginTop: 24 }}>
          <h4>{t('skills')}</h4>
          <div className="tags">
            {SKILLS.map((s) => (
              <span className="tag" key={s}>
                <TechIcon name={s} size={14} />
                <span>{s}</span>
              </span>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <Link className="btn btn-solid" to="/contact">{t('work_with_me')}</Link>
        </div>
      </div>
    </section>
  )
}
