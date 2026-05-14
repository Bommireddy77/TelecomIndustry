import express from 'express'
import * as billingController from '@/controllers/billingController.js'
import { authMiddleware } from '@/middleware/auth.js'

const router = express.Router()

router.post('/invoice', authMiddleware, billingController.createInvoice)
router.get('/invoices', authMiddleware, billingController.getInvoices)
router.put('/:id/payment', authMiddleware, billingController.updatePaymentStatus)

export default router
