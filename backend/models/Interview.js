const mongoose = require('mongoose')

const interviewSchema = new mongoose.Schema({
  application: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true, index: true },
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startsAt: { type: Date, required: true },
  durationMinutes: { type: Number, default: 30 },
  location: { type: String, default: '' },
  status: { type: String, enum: ['proposed', 'confirmed', 'cancelled'], default: 'proposed' },
}, { timestamps: true })

interviewSchema.index({ recruiter: 1, startsAt: 1 })
module.exports = mongoose.model('Interview', interviewSchema)
