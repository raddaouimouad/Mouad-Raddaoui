import { Link } from 'react-router-dom'
import { TbSchool, TbCertificate, TbMapPin } from 'react-icons/tb'
import { PROFILE, EDUCATION, CERTIFICATES } from '../data/projects'
import { useApp } from '../context/AppContext'

export default function About() {
  const { lang, t } = useApp()

  return (
    <section style={{ paddingTop: 48 }}>
      <div className="wrap">
        <div className="about-intro">
          <span className="mono">{t('about_kicker')}</span>
          <h1 className="about-title">{t('about_title')}</h1>
          <p className="about-bio">{t('about_bio')}</p>

          <div className="about-meta">
            <div>
              <span className="mono">{t('about_email')}</span>
              <p>{PROFILE.email}</p>
            </div>
            <div>
              <span className="mono">{t('about_location')}</span>
              <p>{PROFILE.location}</p>
            </div>
          </div>

          <div className="hero-actions">
            <a className="btn btn-solid" href={PROFILE.cv} download>{t('about_download_cv')}</a>
            <a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">{t('about_github')} ↗</a>
            <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">{t('about_linkedin')} ↗</a>
            <Link className="btn btn-ghost" to="/contact">{t('nav_contact')}</Link>
          </div>
        </div>

        <div className="about-section">
          <span className="mono">{t('about_edu_kicker')}</span>
          <h2 className="about-section-title">{t('about_edu_title')}</h2>
          <div className="edu-list">
            {EDUCATION.map((item) => {
              const schoolName = typeof item.school === 'string' ? item.school : item.school[lang]
              const loc = typeof item.location === 'string' ? item.location : item.location[lang]
              return (
                <article className="edu-card" key={`${item.period}-${item.degree.en}`}>
                  <div className="edu-card-head">
                    <div className="edu-card-icon" aria-hidden="true">
                      <TbSchool size={18} />
                    </div>
                    <div className="edu-card-meta">
                      <span className="mono edu-period">{item.period}</span>
                      <h3>{item.degree[lang]}</h3>
                      <p className="edu-school">
                        <span>{schoolName}</span>
                        {loc && (
                          <span className="edu-loc">
                            <TbMapPin size={13} /> {loc}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  {item.desc && <p className="edu-desc">{item.desc[lang]}</p>}
                </article>
              )
            })}
          </div>
        </div>

        <div className="about-section">
          <span className="mono">{t('about_cert_kicker')}</span>
          <h2 className="about-section-title">{t('about_cert_title')}</h2>
          <div className="cert-grid">
            {CERTIFICATES.map((cert) => (
              <article className="cert-card" key={`${cert.year}-${cert.title.en}`}>
                <div className="cert-card-top">
                  <span className="cert-icon" aria-hidden="true">
                    <TbCertificate size={18} />
                  </span>
                  <span className="mono cert-year">{cert.year}</span>
                </div>
                <h3>{cert.title[lang]}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                {cert.url && (
                  <a className="cert-link" href={cert.url} target="_blank" rel="noreferrer">
                    {t('about_cert_verify')}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
