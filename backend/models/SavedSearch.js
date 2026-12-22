const mongoose = require('mongoose')

const savedSearchSchema = new mongoose.Schema({
  seeker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true },
  filters: { type: mongoose.Schema.Types.Mixed, default: {} },
  emailAlerts: { type: Boolean, default: true },
}, { timestamps: true })

savedSearchSchema.index({ seeker: 1, createdAt: -1 })
module.exports = mongoose.model('SavedSearch', savedSearchSchema)
