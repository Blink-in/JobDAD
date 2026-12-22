const Company = require('../models/Company')

exports.create = async (req, res, next) => {
  try {
    const company = await Company.create({ ...req.body, owner: req.user.id })
    res.status(201).json({ company })
  } catch (error) {
    next(error)
  }
}

exports.list = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))
    const filter = req.query.q ? { $text: { $search: req.query.q } } : {}
    const [items, total] = await Promise.all([
      Company.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Company.countDocuments(filter),
    ])
    res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
    next(error)
  }
}
