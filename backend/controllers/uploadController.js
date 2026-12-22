const crypto = require('crypto')
const { createUploadUrl } = require('../store/s3')

const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp']
const maxBytes = 5 * 1024 * 1024

exports.createUpload = async (req, res, next) => {
  try {
    const { fileName, contentType, size } = req.body
    if (!allowedTypes.includes(contentType)) return res.status(400).json({ message: 'Unsupported file type' })
    if (!Number.isFinite(Number(size)) || Number(size) <= 0 || Number(size) > maxBytes) {
      return res.status(400).json({ message: 'File must be between 1 byte and 5 MB' })
    }
    const safeName = (fileName || 'upload').replace(/[^a-zA-Z0-9._-]/g, '-')
    const key = `${req.user.id}/${crypto.randomUUID()}-${safeName}`
    const uploadUrl = await createUploadUrl({ key, contentType })
    res.json({ uploadUrl, key })
  } catch (error) {
    next(error)
  }
}
