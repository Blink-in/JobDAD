const User = require('../models/User')
const Company = require('../models/Company')

exports.users = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20))
    const filter = req.query.role ? { role: req.query.role } : {}
    const [items, total] = await Promise.all([
      User.find(filter).select('name email role createdAt').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      User.countDocuments(filter),
    ])
    res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
    next(error)
  }
}

exports.companies = async (req, res, next) => {
  try {
    const items = await Company.find({ verified: false }).sort({ createdAt: -1 })
    res.json({ items })
  } catch (error) {
    next(error)
  }
}

exports.verifyCompany = async (req, res, next) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, { verified: true }, { new: true })
    if (!company) return res.status(404).json({ message: 'Company not found' })
    res.json({ company })
  } catch (error) {
    next(error)
  }
}
