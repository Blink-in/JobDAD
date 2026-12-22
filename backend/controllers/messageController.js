const Application = require('../models/Application')
const Message = require('../models/Message')

async function canAccess(applicationId, user) {
  const application = await Application.findById(applicationId).populate('job')
  if (!application) return null
  const isSeeker = application.seeker.toString() === user.id
  const isRecruiter = application.job.recruiter.toString() === user.id
  return isSeeker || isRecruiter ? application : null
}

exports.list = async (req, res, next) => {
  try {
    if (!(await canAccess(req.params.applicationId, req.user))) return res.status(403).json({ message: 'Application access denied' })
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 30))
    const filter = { application: req.params.applicationId }
    const [items, total] = await Promise.all([
      Message.find(filter).populate('sender', 'name').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Message.countDocuments(filter),
    ])
    res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
    next(error)
  }
}

exports.send = async (req, res, next) => {
  try {
    if (!(await canAccess(req.params.applicationId, req.user))) return res.status(403).json({ message: 'Application access denied' })
    if (!req.body.body?.trim()) return res.status(400).json({ message: 'Message is required' })
    const message = await Message.create({ application: req.params.applicationId, sender: req.user.id, body: req.body.body.trim() })
    res.status(201).json({ message })
  } catch (error) {
    next(error)
  }
}
