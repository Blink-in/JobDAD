const crypto = require('crypto')
const User = require('../models/User')
const { signToken, setAuthCookie } = require('../utils/token')

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    emailVerified: user.emailVerified,
    phoneVerified: user.phoneVerified,
  }
}

exports.signUp = async (req, res, next) => {
  try {
    const { name, email, phone, password, role } = req.body
    if (!name || !email || !phone || !password || !['seeker', 'recruiter'].includes(role)) {
      return res.status(400).json({ message: 'Complete all fields and choose a valid role' })
    }
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' })
    if (await User.exists({ email: email.toLowerCase() })) {
      return res.status(409).json({ message: 'An account already uses this email' })
    }
    const code = String(Math.floor(100000 + Math.random() * 900000))
    const user = await User.create({
      name,
      email,
      phone,
      password,
      role,
      verificationCodeHash: crypto.createHash('sha256').update(code).digest('hex'),
      verificationExpiresAt: Date.now() + 10 * 60 * 1000,
    })
    setAuthCookie(res, signToken(user.id))
    res.status(201).json({
      user: publicUser(user),
      verificationCode: process.env.NODE_ENV === 'development' ? code : undefined,
    })
  } catch (error) {
    next(error)
  }
}

exports.signIn = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email?.toLowerCase() }).select('+password')
    if (!user || !(await user.comparePassword(req.body.password || ''))) {
      return res.status(401).json({ message: 'Email or password is incorrect' })
    }
    setAuthCookie(res, signToken(user.id))
    res.json({ user: publicUser(user) })
  } catch (error) {
    next(error)
  }
}

exports.me = (req, res) => res.json({ user: publicUser(req.user) })

exports.signOut = (_req, res) => {
  res.clearCookie('jobdad_token')
  res.json({ message: 'Signed out' })
}

exports.verify = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('+verificationCodeHash +verificationExpiresAt')
    const hash = crypto.createHash('sha256').update(req.body.code || '').digest('hex')
    if (!user || user.verificationExpiresAt < new Date() || hash !== user.verificationCodeHash) {
      return res.status(400).json({ message: 'Code is invalid or expired' })
    }
    user.emailVerified = true
    user.phoneVerified = true
    user.verificationCodeHash = undefined
    user.verificationExpiresAt = undefined
    await user.save()
    res.json({ user: publicUser(user) })
  } catch (error) {
    next(error)
  }
}

exports.forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email?.toLowerCase() }).select('+resetTokenHash +resetExpiresAt')
    if (user) {
      const token = crypto.randomBytes(32).toString('hex')
      user.resetTokenHash = crypto.createHash('sha256').update(token).digest('hex')
      user.resetExpiresAt = Date.now() + 30 * 60 * 1000
      await user.save()
    }
    res.json({ message: 'If an account uses that email, a reset link is on its way.' })
  } catch (error) {
    next(error)
  }
}
