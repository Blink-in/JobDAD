const SavedSearch = require('../models/SavedSearch')

exports.list = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))
    const filter = { seeker: req.user.id }
    const [items, total] = await Promise.all([
      SavedSearch.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      SavedSearch.countDocuments(filter),
    ])
    res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
    next(error)
  }
}

exports.create = async (req, res, next) => {
  try {
    if (!req.body.name || !req.body.filters) return res.status(400).json({ message: 'Name and filters are required' })
    const item = await SavedSearch.create({ seeker: req.user.id, name: req.body.name, filters: req.body.filters, emailAlerts: req.body.emailAlerts !== false })
    res.status(201).json({ item })
  } catch (error) {
    next(error)
  }
}
