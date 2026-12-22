const express = require('express')
const controller = require('../controllers/adminController')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.use(requireAuth, requireRole('admin'))
router.get('/users', controller.users)
router.get('/companies', controller.companies)
router.patch('/companies/:id/verify', controller.verifyCompany)

module.exports = router
