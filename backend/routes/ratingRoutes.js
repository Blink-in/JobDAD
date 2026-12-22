const express = require('express')
const controller = require('../controllers/ratingController')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.get('/company/:companyId', controller.companySummary)
router.post('/', requireAuth, requireRole('seeker'), controller.create)
router.post('/:id/report', requireAuth, controller.report)
router.get('/moderation', requireAuth, requireRole('admin'), controller.moderationQueue)
router.patch('/:id/moderate', requireAuth, requireRole('admin'), controller.moderate)

module.exports = router
