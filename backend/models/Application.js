const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true, index: true },
  seeker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  status: { type: String, enum: ['Applied', 'Viewed', 'Shortlisted', 'Interview', 'Offer', 'Hired', 'Rejected', 'Withdrawn', 'No response'], default: 'Applied', index: true },
  priority: { type: Boolean, default: false },
  statusHistory: [{ status: String, changedAt: { type: Date, default: Date.now }, note: String }],
  ratingEligibleAt: { type: Date },
}, { timestamps: true })

applicationSchema.index({ job: 1, seeker: 1 }, { unique: true })
applicationSchema.index({ seeker: 1, createdAt: -1 })
applicationSchema.pre('save', function(next) {
  if (this.isNew) this.statusHistory.push({ status: this.status })
  next()
})

module.exports = mongoose.model('Application', applicationSchema)
