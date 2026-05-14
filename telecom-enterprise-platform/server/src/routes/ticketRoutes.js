import express from 'express'
import * as ticketController from '@/controllers/ticketController.js'
import { authMiddleware } from '@/middleware/auth.js'

const router = express.Router()

router.post('/', authMiddleware, ticketController.createTicket)
router.get('/', authMiddleware, ticketController.getAllTickets)
router.put('/:id', authMiddleware, ticketController.updateTicket)

export default router
