const mongoose = require('mongoose')

const companySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  domain: { type: String, required: true, lowercase: true, trim: true, index: true },
  description: { type: String, default: '' },
  location: { type: String, default: '' },
  logoUrl: { type: String, default: '' },
  verified: { type: Boolean, default: false },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  team: [{ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, role: { type: String, enum: ['owner', 'hiring-manager', 'interviewer'] } }],
}, { timestamps: true })

companySchema.index({ name: 'text', description: 'text' })
module.exports = mongoose.model('Company', companySchema)
