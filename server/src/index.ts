import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import productsRouter from './routes/products'
import tailorsRouter from './routes/tailors'
import fabricsRouter from './routes/fabrics'
import searchRouter from './routes/search'
import bookingsRouter from './routes/bookings'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'

const app = express()
const PORT = process.env.PORT || 4000

// ==================== Middleware ====================
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    process.env.CLIENT_URL || 'http://localhost:3000',
  ],
  credentials: true,
}))

app.use(express.json({ limit: '10mb' }))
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
