import { motion as Motion } from 'framer-motion'
import { useState } from 'react'
import { theme } from '../theme'
import { MagneticButton } from './MagneticButton'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

const contactEmail = 'turayevmurodali9@gmail.com'

const contacts = [
  { label: 'Email', value: contactEmail, href: `mailto:${contactEmail}` },
  { label: 'Telegram', value: '@Coder_06', href: 'https://t.me/Coder_06' },
]

export function Contact({ t }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const isSending = status === 'sending'

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const openEmailFallback = () => {
    const subject = encodeURIComponent(`Portfolio message from ${formData.name || 'Visitor'}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    )

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _captcha: 'false',
          _subject: `Portfolio message from ${formData.name || 'Visitor'}`,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      if (!response.ok) {
        throw new Error('Message request failed')
      }

      setFormData({ name: '', email: '', message: '' })
      setStatus('success')
    } catch {
      openEmailFallback()
      setStatus('fallback')
    }
  }

  return (
    <RevealSection id="contact" className="pb-28">
      <SectionHeader label={t.contact.label} title={t.contact.title} description={t.contact.description} />

      <Motion.div
        className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.22 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        <Motion.div
          className={`rounded-3xl p-8 will-change-transform ${theme.glass}`}
          variants={{ hidden: { opacity: 0, y: 28, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className={`text-2xl font-bold ${theme.textMain}`}>{t.contact.details}</h3>
          <div className="mt-7 space-y-4">
            {contacts.map((contact) => (
              <Motion.a
                key={contact.label}
                className={`block cursor-pointer rounded-2xl border border-slate-200/80 bg-white/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:text-cyan-500 hover:shadow-lg hover:shadow-cyan-900/10 dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-cyan-300/50 dark:hover:text-cyan-200 ${theme.textSoft}`}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
                whileHover={{ x: 6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="font-semibold">{contact.label}:</span> {contact.value}
              </Motion.a>
            ))}
          </div>
        </Motion.div>

        <Motion.form
          className={`rounded-3xl p-8 will-change-transform ${theme.glassStrong}`}
          variants={{ hidden: { opacity: 0, y: 28, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={`text-sm font-semibold ${theme.textSoft}`}>
              {t.contact.name}
              <input
                className={`mt-3 w-full rounded-2xl px-4 py-4 ${theme.input}`}
                name="name"
                placeholder={t.contact.namePlaceholder}
                required
                type="text"
                value={formData.name}
                onChange={handleChange}
              />
            </label>
            <label className={`text-sm font-semibold ${theme.textSoft}`}>
              {t.contact.email}
              <input
                className={`mt-3 w-full rounded-2xl px-4 py-4 ${theme.input}`}
                name="email"
                placeholder={t.contact.emailPlaceholder}
                required
                type="email"
                value={formData.email}
                onChange={handleChange}
              />
            </label>
          </div>

          <label className={`mt-5 block text-sm font-semibold ${theme.textSoft}`}>
            {t.contact.message}
            <textarea
              className={`mt-3 min-h-36 w-full resize-none rounded-2xl px-4 py-4 ${theme.input}`}
              name="message"
              placeholder={t.contact.messagePlaceholder}
              required
              value={formData.message}
              onChange={handleChange}
            />
          </label>

          <MagneticButton
            type="submit"
            disabled={isSending}
            className={`mt-6 w-full cursor-pointer rounded-full px-7 py-4 text-sm font-bold text-white shadow-2xl shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-400/40 sm:w-auto ${theme.buttonGradient}`}
          >
            {isSending ? t.contact.sending || 'Sending...' : t.contact.submit}
          </MagneticButton>

          {status === 'success' && <p className="mt-4 text-sm font-medium text-emerald-500">{t.contact.success || 'Message sent.'}</p>}
          {status === 'fallback' && <p className={`mt-4 text-sm font-medium ${theme.textSoft}`}>{t.contact.fallback || 'Email window opened.'}</p>}
        </Motion.form>
      </Motion.div>
    </RevealSection>
  )
}
