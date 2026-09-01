import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import productsRouter from './routes/products'
import tailorsRouter from './routes/tailors'
import fabricsRouter from './routes/fabrics'
import searchRouter from './routes/search'
import bookingsRouter from './routes/bookings'
import ordersRouter from './routes/orders'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'

const app = express()
const PORT = process.env.PORT || 4000

// ==================== Middleware ====================
const isDev = (process.env.NODE_ENV || 'development') !== 'production'
// CLIENT_URL is an explicit allowlist — comma-separate to add Vercel preview
// domains. Never widen this to a wildcard; it's incompatible with credentials
// and removes the control rather than fixing it.
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:3010')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

app.use(cors({
  // In dev, accept any localhost/127.0.0.1 port (Vite may fall back to 3001+
  // if another local app is on 3000). In prod, lock to the configured client.
  origin: (origin, cb) => {
    if (!origin) return cb(null, true) // curl / same-origin / server-to-server
    if (isDev && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return cb(null, true)
    }
    // Deny with `false`, not an Error — an Error turns a blocked origin into a
    // 500 that reads like an outage instead of a config problem.
    return cb(null, allowedOrigins.includes(origin))
  },
  credentials: true,
}))

// Keep the raw bytes around — Paystack signs webhooks over the exact body,
// so re-serialising the parsed JSON would break the signature check.
app.use(express.json({
  limit: '10mb',
  verify: (req, _res, buf) => { (req as express.Request & { rawBody?: Buffer }).rawBody = buf },
}))
app.use(express.urlencoded({ extended: true }))

// Request logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// ==================== Health check ====================
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: '0.1.0',
  })
})

// ==================== API Routes ====================
app.use('/api/products', productsRouter)
app.use('/api/tailors', tailorsRouter)
app.use('/api/fabrics', fabricsRouter)
app.use('/api/search', searchRouter)
app.use('/api/bookings', bookingsRouter)
app.use('/api/orders', ordersRouter)

// ==================== 404 / Error handling ====================
app.use(notFoundHandler)
app.use(errorHandler)

// ==================== Start ====================
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════╗
  ║        Ronsho API Server             ║
  ║  Running on http://localhost:${PORT}    ║
  ║  Environment: ${(process.env.NODE_ENV || 'development').padEnd(21)}║
  ╚══════════════════════════════════════╝
  `)
})

export default app
