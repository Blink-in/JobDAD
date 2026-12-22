const Offer = require('../models/Offer')

exports.list = async (req, res, next) => {
  try {
    const items = await Offer.find({ seeker: req.user.id }).sort({ createdAt: -1 })
    res.json({ items })
  } catch (error) {
    next(error)
  }
}

exports.create = async (req, res, next) => {
  try {
    const required = ['company', 'role', 'salary']
    if (required.some((key) => req.body[key] === undefined || req.body[key] === '')) {
      return res.status(400).json({ message: 'Company, role and salary are required' })
    }
    const item = await Offer.create({ ...req.body, seeker: req.user.id })
    res.status(201).json({ item })
  } catch (error) {
    next(error)
  }
}
