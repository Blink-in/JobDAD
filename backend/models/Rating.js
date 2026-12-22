const mongoose = require('mongoose')

const ratingSchema = new mongoose.Schema({
  application: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true, unique: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true, index: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
  accuracy: { type: Number, min: 1, max: 5, required: true },
  payHonesty: { type: Number, min: 1, max: 5, required: true },
  communication: { type: Number, min: 1, max: 5, required: true },
  fairness: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, maxlength: 280, default: '' },
  recruiterReply: { type: String, maxlength: 280, default: '' },
  reported: { type: Boolean, default: false },
  moderationStatus: { type: String, enum: ['visible', 'pending', 'removed'], default: 'visible', index: true },
}, { timestamps: true })

ratingSchema.index({ company: 1, moderationStatus: 1 })
module.exports = mongoose.model('Rating', ratingSchema)
