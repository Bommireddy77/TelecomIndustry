import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import 'dotenv/config.js'
import { connectDB } from '@/config/database.js'
import authRoutes from '@/routes/authRoutes.js'
import customerRoutes from '@/routes/customerRoutes.js'
import simRoutes from '@/routes/simRoutes.js'
import ticketRoutes from '@/routes/ticketRoutes.js'
import billingRoutes from '@/routes/billingRoutes.js'

const app = express()

// Middleware
app.use(helmet())
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }))
app.use(express.json())

// Connect Database
connectDB()

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/sims', simRoutes)
app.use('/api/tickets', ticketRoutes)
app.use('/api/billing', billingRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Telecom Enterprise Server is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: 'Internal Server Error', error: err.message })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app
