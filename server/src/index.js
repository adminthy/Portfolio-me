import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import pg from 'pg'

const app = express()
const PORT = process.env.PORT || 4000
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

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

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
