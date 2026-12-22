const Job = require('../models/Job')
const Company = require('../models/Company')
const { checkJobQuality } = require('../utils/jobQuality')

exports.create = async (req, res, next) => {
  try {
    const company = await Company.findOne({ _id: req.body.company, owner: req.user.id })
    if (!company) return res.status(403).json({ message: 'You do not own this company' })
    const quality = checkJobQuality(req.body)
    const job = await Job.create({
      ...req.body,
      recruiter: req.user.id,
      status: req.body.status === 'published' && quality.valid ? 'published' : 'draft',
      expiresAt: req.body.status === 'published' ? new Date(Date.now() + 45 * 24 * 60 * 60 * 1000) : undefined,
      reconfirmedAt: req.body.status === 'published' ? new Date() : undefined,
      transparency: { lastConfirmedAt: new Date() },
    })
    res.status(201).json({ job, quality })
  } catch (error) {
    next(error)
  }
}

exports.search = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))
    const filter = { status: 'published', expiresAt: { $gt: new Date() } }
    if (req.query.q) filter.$text = { $search: req.query.q }
    if (req.query.location) filter.location = new RegExp(req.query.location, 'i')
    if (req.query.workMode) filter.workMode = req.query.workMode
    if (req.query.experienceLevel) filter.experienceLevel = req.query.experienceLevel
    if (req.query.jobType) filter.jobType = req.query.jobType
    if (req.query.salaryMin) filter.salaryMax = { $gte: Number(req.query.salaryMin) }
    const [items, total] = await Promise.all([
      Job.find(filter).populate('company', 'name domain verified logoUrl location').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Job.countDocuments(filter),
    ])
    res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
    next(error)
  }
}

exports.detail = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate('company')
    if (!job || job.status !== 'published') return res.status(404).json({ message: 'Job not found' })
    res.json({ job })
  } catch (error) {
    next(error)
  }
}

exports.quality = (req, res) => res.json({ quality: checkJobQuality(req.body) })
