const express = require('express')
const controller = require('../controllers/applicationController')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.post('/', requireAuth, requireRole('seeker'), controller.apply)
router.get('/mine', requireAuth, requireRole('seeker'), controller.listMine)
router.get('/job/:jobId', requireAuth, requireRole('recruiter', 'admin'), controller.pipeline)
router.patch('/:id/status', requireAuth, requireRole('recruiter', 'admin'), controller.updateStatus)

module.exports = router
