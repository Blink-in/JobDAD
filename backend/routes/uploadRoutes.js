const express = require('express')
const controller = require('../controllers/uploadController')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()
router.post('/', requireAuth, controller.createUpload)

module.exports = router
