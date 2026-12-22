const Application = require('../models/Application')
const Job = require('../models/Job')
const Notification = require('../models/Notification')

async function applyGhostRules() {
  const staleDate = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
  const stale = await Application.find({ status: 'Applied', createdAt: { $lte: staleDate } })
  for (const application of stale) {
    application.status = 'No response'
    application.statusHistory.push({ status: 'No response', note: 'Automatically marked after 14 days without a reply.' })
    await application.save()
    await Notification.create({ user: application.seeker, type: 'no-response', title: 'Application marked as no response', link: `/applications/${application.id}` })
  }
  await Job.updateMany({ status: 'published', expiresAt: { $lte: new Date() } }, { status: 'closed', closeReason: 'paused' })
}

module.exports = { applyGhostRules }
