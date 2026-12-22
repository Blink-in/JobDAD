require('dotenv').config()
const mongoose = require('mongoose')
const User = require('./models/User')
const Company = require('./models/Company')
const Job = require('./models/Job')
const Application = require('./models/Application')
const Rating = require('./models/Rating')

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI)
  await Promise.all([User.deleteMany({}), Company.deleteMany({}), Job.deleteMany({}), Application.deleteMany({}), Rating.deleteMany({})])

  const [seeker, recruiter] = await User.create([
    { name: 'Maya Chen', email: 'maya@example.com', phone: '+15550001001', password: 'Password123!', role: 'seeker', emailVerified: true, phoneVerified: true },
    { name: 'Jordan Ellis', email: 'jordan@northstarlabs.com', phone: '+15550001002', password: 'Password123!', role: 'recruiter', emailVerified: true, phoneVerified: true },
  ])
  const [northstar, fieldwork, cedar] = await Company.create([
    { name: 'Northstar Labs', domain: 'northstarlabs.com', description: 'Applied research and design tools for healthcare teams.', location: 'Austin, TX', verified: true, owner: recruiter.id },
    { name: 'Fieldwork Systems', domain: 'fieldwork.systems', description: 'Reliable operations software for distributed teams.', location: 'Denver, CO', verified: true, owner: recruiter.id },
    { name: 'Cedar & Finch', domain: 'cedarandfinch.com', description: 'A small financial planning studio with a long-term outlook.', location: 'Remote', verified: false, owner: recruiter.id },
  ])
  const jobs = await Job.create([
    { company: northstar.id, recruiter: recruiter.id, title: 'Senior Product Designer', description: 'Lead end-to-end product design for clinical workflow tools used by care teams.', responsibilities: ['Own discovery and prototyping', 'Partner with engineering and research'], requiredSkills: ['Product design', 'Figma', 'Research'], location: 'Austin, TX', workMode: 'hybrid', salaryMin: 118000, salaryMax: 142000, experienceLevel: 'senior', status: 'published', expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), reconfirmedAt: new Date(), transparency: { medianDaysToReply: 2, responseRate: 86, ghostingRate: 7, averageRating: 4.6, lastConfirmedAt: new Date() } },
    { company: fieldwork.id, recruiter: recruiter.id, title: 'Frontend Engineer', description: 'Build accessible, dependable interfaces for field operations teams.', responsibilities: ['Ship React features', 'Improve frontend performance'], requiredSkills: ['React', 'TypeScript', 'Accessibility'], location: 'Denver, CO', workMode: 'hybrid', salaryMin: 105000, salaryMax: 128000, experienceLevel: 'mid', status: 'published', expiresAt: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000), reconfirmedAt: new Date(), transparency: { medianDaysToReply: 3, responseRate: 78, ghostingRate: 11, averageRating: 4.2, lastConfirmedAt: new Date() } },
    { company: cedar.id, recruiter: recruiter.id, title: 'Customer Operations Lead', description: 'Create a clear and humane customer operations practice for a growing advisory firm.', responsibilities: ['Build service standards', 'Coach a small support team'], requiredSkills: ['Operations', 'Coaching', 'CRM'], location: 'Remote', workMode: 'remote', salaryMin: 92000, salaryMax: 112000, experienceLevel: 'lead', status: 'published', expiresAt: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), reconfirmedAt: new Date(), transparency: { medianDaysToReply: 4, responseRate: 72, ghostingRate: 14, averageRating: 4.1, lastConfirmedAt: new Date() } },
  ])
  const application = await Application.create({ job: jobs[0].id, seeker: seeker.id, status: 'Rejected' })
  await Rating.create({ application: application.id, job: jobs[0].id, company: northstar.id, accuracy: 5, payHonesty: 5, communication: 4, fairness: 5, comment: 'The role and salary were accurate, and the timeline was clear.' })
  console.log('Seeded Jobdad with 2 users, 3 companies, 3 jobs, 1 application and 1 rating.')
  await mongoose.disconnect()
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
