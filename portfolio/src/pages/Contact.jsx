import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useApp } from '../context/AppContext'
import { PROFILE } from '../data/projects'

const EMAILJS_SERVICE_ID = 'service_c620tqe'
const EMAILJS_TEMPLATE_ID = 'template_iformhv'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const { t } = useApp()

  const handleChange = (e) => {
    if (status !== 'idle') setStatus('idle')
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!EMAILJS_PUBLIC_KEY) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact-page-sec" style={{ paddingTop: 48, paddingBottom: 64, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="wrap" style={{ width: '100%' }}>
        <div className="contact">
          <div>
            <span className="mono">{t('contact_kicker')}</span>
            <h2>{t('contact_title')}</h2>
            <p>{t('contact_sub')}</p>
            <p className="mono" style={{ color: 'var(--text)', textTransform: 'none', letterSpacing: 0 }}>{PROFILE.email}</p>
            <div className="hero-actions">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" style={{ color: 'var(--violet)', fontWeight: 600, fontSize: 14 }}>GitHub ↗</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--violet)', fontWeight: 600, fontSize: 14 }}>LinkedIn ↗</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input required name="name" value={form.name} onChange={handleChange} placeholder={t('your_name')} aria-label={t('your_name')} />
            <input required name="email" type="email" value={form.email} onChange={handleChange} placeholder={t('your_email')} aria-label={t('your_email')} />
            <textarea required name="message" rows="4" value={form.message} onChange={handleChange} placeholder={t('your_msg')} aria-label="Message" />
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? t('sending') : status === 'sent' ? t('sent') : t('send')}
            </button>
            {status === 'error' && (
              <p className="note" role="alert" style={{ color: '#ef4444', margin: 0 }}>
                {t('send_error')}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
