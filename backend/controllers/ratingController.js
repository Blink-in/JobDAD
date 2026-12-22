const Rating = require('../models/Rating')
const Application = require('../models/Application')

exports.create = async (req, res, next) => {
  try {
    const application = await Application.findById(req.body.application).populate('job')
    if (!application || application.seeker.toString() !== req.user.id) return res.status(404).json({ message: 'Application not found' })
    const finished = ['Rejected', 'Withdrawn', 'Hired'].includes(application.status)
    const stale = application.status === 'Applied' && application.createdAt < new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
    if (!finished && !stale) return res.status(409).json({ message: 'This application is not yet eligible for a rating' })
    const values = ['accuracy', 'payHonesty', 'communication', 'fairness']
    if (values.some((key) => !Number.isInteger(req.body[key]) || req.body[key] < 1 || req.body[key] > 5)) {
      return res.status(400).json({ message: 'All four ratings must be whole numbers from 1 to 5' })
    }
    const rating = await Rating.create({
      application: application.id,
      job: application.job.id,
      company: application.job.company,
      accuracy: req.body.accuracy,
      payHonesty: req.body.payHonesty,
      communication: req.body.communication,
      fairness: req.body.fairness,
      comment: req.body.comment || '',
    })
    res.status(201).json({ rating })
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'This application already has a rating' })
    next(error)
  }
}

exports.companySummary = async (req, res, next) => {
  try {
    const ratings = await Rating.find({ company: req.params.companyId, moderationStatus: 'visible' })
    if (ratings.length < 3) return res.json({ count: ratings.length, aggregate: null })
    const keys = ['accuracy', 'payHonesty', 'communication', 'fairness']
    const aggregate = Object.fromEntries(keys.map((key) => [key, Number((ratings.reduce((sum, item) => sum + item[key], 0) / ratings.length).toFixed(1))]))
    res.json({ count: ratings.length, aggregate })
  } catch (error) {
    next(error)
  }
}

exports.report = async (req, res, next) => {
  try {
    const rating = await Rating.findByIdAndUpdate(req.params.id, { reported: true, moderationStatus: 'pending' }, { new: true })
    if (!rating) return res.status(404).json({ message: 'Rating not found' })
    res.json({ rating })
  } catch (error) {
    next(error)
  }
}

exports.moderationQueue = async (_req, res, next) => {
  try {
    const items = await Rating.find({ moderationStatus: 'pending' }).populate('job', 'title').sort({ updatedAt: -1 })
    res.json({ items })
  } catch (error) {
    next(error)
  }
}

exports.moderate = async (req, res, next) => {
  try {
    if (!['visible', 'removed'].includes(req.body.status)) return res.status(400).json({ message: 'Invalid moderation status' })
    const rating = await Rating.findByIdAndUpdate(req.params.id, { moderationStatus: req.body.status, reported: false }, { new: true })
    if (!rating) return res.status(404).json({ message: 'Rating not found' })
    res.json({ rating })
  } catch (error) {
    next(error)
  }
}
