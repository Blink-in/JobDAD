const nodemailer = require('nodemailer')

function createTransport() {
  if (!process.env.SMTP_HOST) return null
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  })
}

async function sendEmail({ to, subject, text }) {
  const transport = createTransport()
  if (!transport) return
  await transport.sendMail({ from: process.env.EMAIL_FROM || 'Jobdad <no-reply@jobdad.local>', to, subject, text })
}

module.exports = { sendEmail }
