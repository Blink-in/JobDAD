const mongoose = require('mongoose')

const offerSchema = new mongoose.Schema({
  seeker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  salary: { type: Number, required: true },
  benefits: { type: [String], default: [] },
  location: { type: String, default: '' },
  growth: { type: String, default: '' },
  flexibility: { type: String, default: '' },
}, { timestamps: true })

offerSchema.index({ seeker: 1, createdAt: -1 })
module.exports = mongoose.model('Offer', offerSchema)
