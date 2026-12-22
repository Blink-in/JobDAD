const express = require('express')
const controller = require('../controllers/savedSearchController')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.get('/', requireAuth, requireRole('seeker'), controller.list)
router.post('/', requireAuth, requireRole('seeker'), controller.create)

module.exports = router
