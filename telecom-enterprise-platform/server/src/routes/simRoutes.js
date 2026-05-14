import express from 'express'
import * as simController from '@/controllers/simController.js'
import { authMiddleware } from '@/middleware/auth.js'

const router = express.Router()

router.get('/', authMiddleware, simController.getAllSIMs)
router.post('/activate', authMiddleware, simController.activateSIM)
router.put('/:id/deactivate', authMiddleware, simController.deactivateSIM)

export default router
