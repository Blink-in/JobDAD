const express = require('express')
const controller = require('../controllers/jobController')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.get('/', controller.search)
router.get('/:id', controller.detail)
router.post('/quality-check', requireAuth, requireRole('recruiter', 'admin'), controller.quality)
router.post('/', requireAuth, requireRole('recruiter', 'admin'), controller.create)

module.exports = router
