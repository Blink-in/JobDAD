const express = require('express')
const controller = require('../controllers/interviewController')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.get('/', requireAuth, controller.list)
router.post('/', requireAuth, requireRole('recruiter', 'admin'), controller.create)

module.exports = router
