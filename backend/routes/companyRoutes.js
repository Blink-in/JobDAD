const express = require('express')
const controller = require('../controllers/companyController')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.get('/', controller.list)
router.post('/', requireAuth, requireRole('recruiter', 'admin'), controller.create)

module.exports = router
