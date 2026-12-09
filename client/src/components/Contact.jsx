import { useState } from 'react'
import Typewriter from './Typewriter'

const MY_EMAIL = 'it0401927@gmail.com'
const MY_TELEGRAM = 'Chanthymmm'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:border-slate-600 dark:bg-slate-900 dark:text-white'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError(err.message === 'Failed to fetch' ? 'Cannot reach the server.' : err.message)
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 px-4 py-20 text-slate-900 dark:text-white">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-3xl font-bold">
          <Typewriter text="Get In Touch" speed={80} />
        </h2>
        <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-linear-to-r from-sky-400 to-fuchsia-500" />
        <p className="mt-6 text-center text-slate-500 dark:text-slate-400">
          <Typewriter text="Have a question or want to work together? Send me a message." speed={30} delay={600} />
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" maxLength={100} required className={input} />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Your email" maxLength={255} required className={input} />
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your message" rows={5} maxLength={2000} required className={input} />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-lg bg-sky-500 px-6 py-3 font-medium text-white transition duration-300 hover:scale-[1.02] hover:bg-sky-600 disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-center text-emerald-500">Thank you! Your message has been sent.</p>
          )}
          {status === 'error' && <p className="text-center text-red-500">{error}</p>}
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`https://t.me/${MY_TELEGRAM}`} target="_blank" rel="noreferrer" className="rounded-lg border border-sky-500 px-5 py-2 text-sky-500 transition duration-300 hover:scale-105">
            Telegram
          </a>
          <a href={`mailto:${MY_EMAIL}`} className="rounded-lg border border-sky-500 px-5 py-2 text-sky-500 transition duration-300 hover:scale-105">
            Email
          </a>
        </div>
        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">{MY_EMAIL}</p>
      </div>
    </section>
  )
}