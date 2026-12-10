import 'dotenv/config'
import crypto from 'node:crypto'
import express from 'express'
import cors from 'cors'
import pg from 'pg'
import jwt from 'jsonwebtoken'

const app = express()
const PORT = process.env.PORT || 4000
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })

if (!process.env.JWT_SECRET || !process.env.ADMIN_PASSWORD) {
  console.warn('Warning: JWT_SECRET or ADMIN_PASSWORD is missing. Admin login is disabled.')
}

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

// ---------- Helpers ----------
const safeEqual = (a, b) => {
  const ha = crypto.createHash('sha256').update(String(a)).digest()
  const hb = crypto.createHash('sha256').update(String(b)).digest()
  return crypto.timingSafeEqual(ha, hb)
}

const requireAdmin = (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '')
  try {
    jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Unauthorized.' })
  }
}

// Simple rate limit for login: 5 attempts per 15 minutes per IP
const attempts = new Map()
const loginLimiter = (req, res, next) => {
  const now = Date.now()
  const windowMs = 15 * 60 * 1000
  const list = (attempts.get(req.ip) || []).filter((t) => now - t < windowMs)
  if (list.length >= 5) {
    return res.status(429).json({ error: 'Too many attempts. Try again later.' })
  }
  list.push(now)
  attempts.set(req.ip, list)
  next()
}

// ---------- Routes ----------
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1')
    res.json({ message: 'Backend is working!', database: 'connected' })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ message: 'Backend is working!', database: 'NOT connected' })
  }
})

app.post('/api/contact', async (req, res) => {
  const name = String(req.body.name || '').trim()
  const email = String(req.body.email || '').trim()
  const body = String(req.body.message || '').trim()

  if (!name || !email || !body) {
    return res.status(400).json({ error: 'Please fill in all fields.' })
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email.' })
  }
  if (name.length > 100 || email.length > 255 || body.length > 2000) {
    return res.status(400).json({ error: 'Text is too long.' })
  }

  try {
    await db.query(
      'INSERT INTO messages (name, email, body) VALUES ($1, $2, $3)',
      [name, email, body]
    )
    res.status(201).json({ ok: true })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: 'Server error.' })
  }
})

app.post('/api/auth/login', loginLimiter, (req, res) => {
  const { password } = req.body
  if (!process.env.JWT_SECRET || !process.env.ADMIN_PASSWORD || !password) {
    return res.status(401).json({ error: 'Wrong password.' })
  }
  if (!safeEqual(password, process.env.ADMIN_PASSWORD)) {
    return res.status(401).json({ error: 'Wrong password.' })
  }
  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '2h' })
  res.json({ token })
})

app.get('/api/messages', requireAdmin, async (req, res) => {
  try {
    const { rows } = await db.query(
      'SELECT id, name, email, body, created_at FROM messages ORDER BY created_at DESC'
    )
    res.json(rows)
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: 'Server error.' })
  }
})

app.delete('/api/messages/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id.' })
  try {
    await db.query('DELETE FROM messages WHERE id = $1', [id])
    res.json({ ok: true })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: 'Server error.' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})