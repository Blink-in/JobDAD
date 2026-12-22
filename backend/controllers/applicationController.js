const Application = require('../models/Application')
const Job = require('../models/Job')
const Notification = require('../models/Notification')

exports.apply = async (req, res, next) => {
  try {
    const job = await Job.findById(req.body.job)
    if (!job || job.status !== 'published') return res.status(404).json({ message: 'Job is not open' })
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    const priorityCount = await Application.countDocuments({ seeker: req.user.id, priority: true, createdAt: { $gte: weekAgo } })
    const priority = req.body.priority === true
    if (priority && priorityCount >= 5) return res.status(429).json({ message: 'Weekly priority application limit reached' })
    const application = await Application.create({ job: job.id, seeker: req.user.id, priority })
    res.status(201).json({ application })
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'You already applied to this job' })
    next(error)
  }
}

exports.listMine = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))
    const filter = { seeker: req.user.id }
    const [items, total] = await Promise.all([
      Application.find(filter).populate('job', 'title salaryMin salaryMax location workMode').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Application.countDocuments(filter),
    ])
    res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
    next(error)
  }
}

exports.pipeline = async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.jobId, recruiter: req.user.id })
    if (!job) return res.status(404).json({ message: 'Job not found' })
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20))
    const filter = { job: job.id }
    const [items, total] = await Promise.all([
      Application.find(filter).populate('seeker', 'name email').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Application.countDocuments(filter),
    ])
    res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
    next(error)
  }
}

exports.updateStatus = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id).populate('job')
    if (!application || application.job.recruiter.toString() !== req.user.id) {
      return res.status(404).json({ message: 'Application not found' })
    }
    const allowed = ['Applied', 'Viewed', 'Shortlisted', 'Interview', 'Offer', 'Hired', 'Rejected', 'Withdrawn', 'No response']
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' })
    application.status = req.body.status
    application.statusHistory.push({ status: req.body.status, note: req.body.note || '' })
    if (['Rejected', 'Withdrawn', 'Hired'].includes(req.body.status)) application.ratingEligibleAt = new Date()
    await application.save()
    await Notification.create({ user: application.seeker, type: 'application-status', title: `Application updated: ${req.body.status}`, link: `/applications/${application.id}` })
    res.json({ application })
  } catch (error) {
    next(error)
  }
}
