const express = require('express')
const rateLimit = require('express-rate-limit')
const controller = require('../controllers/authController')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
})

router.post('/sign-up', authLimiter, controller.signUp)
router.post('/sign-in', authLimiter, controller.signIn)
router.post('/forgot-password', authLimiter, controller.forgotPassword)
router.post('/verify', requireAuth, controller.verify)
router.get('/me', requireAuth, controller.me)
router.post('/sign-out', controller.signOut)

module.exports = router
