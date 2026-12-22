const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema({
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  responsibilities: { type: [String], default: [] },
  requiredSkills: { type: [String], default: [] },
  location: { type: String, default: '' },
  workMode: { type: String, enum: ['remote', 'hybrid', 'onsite'], default: 'onsite' },
  salaryMin: { type: Number, required: true, min: 0 },
  salaryMax: { type: Number, required: true, min: 0 },
  currency: { type: String, default: 'USD' },
  experienceLevel: { type: String, enum: ['entry', 'mid', 'senior', 'lead'], default: 'mid' },
  jobType: { type: String, enum: ['full-time', 'part-time', 'contract', 'internship'], default: 'full-time' },
  status: { type: String, enum: ['draft', 'published', 'closed'], default: 'draft', index: true },
  expiresAt: { type: Date },
  reconfirmedAt: { type: Date },
  closeReason: { type: String, enum: ['filled', 'paused', 'cancelled'] },
  screeningQuestions: [{ question: String, type: { type: String, enum: ['text', 'choice', 'yes-no'] }, choices: [String], required: Boolean }],
  transparency: {
    medianDaysToReply: { type: Number, default: null },
    responseRate: { type: Number, default: null },
    ghostingRate: { type: Number, default: null },
    averageRating: { type: Number, default: null },
    lastConfirmedAt: { type: Date },
  },
}, { timestamps: true })

jobSchema.index({ status: 1, expiresAt: 1 })
jobSchema.index({ title: 'text', description: 'text', requiredSkills: 'text' })
jobSchema.index({ salaryMin: 1, salaryMax: 1, workMode: 1, experienceLevel: 1 })
module.exports = mongoose.model('Job', jobSchema)
