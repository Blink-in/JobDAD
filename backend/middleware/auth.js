const jwt = require('jsonwebtoken')
const User = require('../models/User')

async function requireAuth(req, res, next) {
  try {
    const token = req.cookies.jobdad_token
    if (!token) return res.status(401).json({ message: 'Sign in required' })
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.sub)
    if (!user) return res.status(401).json({ message: 'Account not found' })
    req.user = user
    next()
  } catch {
    res.status(401).json({ message: 'Session expired' })
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Permission denied' })
    }
    next()
  }
}

module.exports = { requireAuth, requireRole }
