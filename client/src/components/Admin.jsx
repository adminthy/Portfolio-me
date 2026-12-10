import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:border-slate-600 dark:bg-slate-900 dark:text-white'

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('admin_token') || '')
  const [password, setPassword] = useState('')
  const [messages, setMessages] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const logout = () => {
    sessionStorage.removeItem('admin_token')
    setToken('')
    setMessages([])
  }

  const load = async (t) => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        headers: { Authorization: `Bearer ${t}` },
      })
      if (res.status === 401) {
        logout()
        setError('Session expired. Please log in again.')
        return
      }
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error')
      setMessages(data)
    } catch (err) {
      setError(err.message === 'Failed to fetch' ? 'Cannot reach the server.' : err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) load(token)
  }, [token])

  const login = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Login failed.')
      sessionStorage.setItem('admin_token', data.token)
      setToken(data.token)
      setPassword('')
    } catch (err) {
      setError(err.message === 'Failed to fetch' ? 'Cannot reach the server.' : err.message)
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id) => {
    if (!window.confirm('Delete this message?')) return
    const res = await fetch(`${API_URL}/api/messages/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (res.ok) setMessages(messages.filter((m) => m.id !== id))
  }

  return (
    <section className="min-h-screen px-4 pt-28 pb-16 text-slate-900 dark:text-white">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin</h1>
          <div className="flex gap-3 text-sm">
            <a href="#" className="rounded-lg border border-sky-500 px-4 py-2 text-sky-500">Back to site</a>
            {token && (
              <button onClick={logout} className="cursor-pointer rounded-lg bg-slate-700 px-4 py-2 text-white">Log out</button>
            )}
          </div>
        </div>

        {!token ? (
          <form onSubmit={login} className="mt-10 space-y-4">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Admin password" required className={input} />
            <button type="submit" disabled={loading} className="w-full cursor-pointer rounded-lg bg-sky-500 px-6 py-3 font-medium text-white hover:bg-sky-600 disabled:opacity-60">
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>
        ) : (
          <div className="mt-8 space-y-4">
            <p className="text-slate-500 dark:text-slate-400">
              {loading ? 'Loading...' : `${messages.length} message(s)`}
            </p>
            {messages.map((m) => (
              <article key={m.id} className="rounded-xl border border-slate-200 bg-white/80 p-5 dark:border-slate-700 dark:bg-slate-800/80">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{m.name}</p>
                    <a href={`mailto:${m.email}`} className="text-sm text-sky-500">{m.email}</a>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(m.created_at).toLocaleString()}</p>
                </div>
                <p className="mt-3 break-words whitespace-pre-wrap">{m.body}</p>
                <button onClick={() => remove(m.id)} className="mt-3 cursor-pointer text-sm text-red-500 hover:underline">Delete</button>
              </article>
            ))}
          </div>
        )}

        {error && <p className="mt-6 text-center text-red-500">{error}</p>}
      </div>
    </section>
  )
}