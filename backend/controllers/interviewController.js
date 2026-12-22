const Application = require('../models/Application')
const Interview = require('../models/Interview')

exports.create = async (req, res, next) => {
  try {
    const application = await Application.findById(req.body.application).populate('job')
    if (!application || application.job.recruiter.toString() !== req.user.id) return res.status(404).json({ message: 'Application not found' })
    if (!req.body.startsAt || new Date(req.body.startsAt) <= new Date()) return res.status(400).json({ message: 'Choose a future interview time' })
    const interview = await Interview.create({ application: application.id, recruiter: req.user.id, startsAt: req.body.startsAt, durationMinutes: req.body.durationMinutes || 30, location: req.body.location || '' })
    res.status(201).json({ interview })
  } catch (error) {
    next(error)
  }
}

exports.list = async (req, res, next) => {
  try {
    const filter = req.user.role === 'seeker'
      ? { application: { $in: await Application.find({ seeker: req.user.id }).distinct('_id') } }
      : { recruiter: req.user.id }
    const items = await Interview.find(filter).populate({ path: 'application', populate: { path: 'job', select: 'title' } }).sort({ startsAt: 1 })
    res.json({ items })
  } catch (error) {
    next(error)
  }
}
