const express = require('express')
const controller = require('../controllers/messageController')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()
router.get('/:applicationId', requireAuth, controller.list)
router.post('/:applicationId', requireAuth, controller.send)

module.exports = router
