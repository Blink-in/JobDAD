const test = require('node:test')
const assert = require('node:assert/strict')
const { checkJobQuality } = require('./jobQuality')

test('publishing requires a valid salary range', () => {
  const quality = checkJobQuality({ title: 'Designer', requiredSkills: [], responsibilities: [] })
  assert.equal(quality.valid, false)
  assert.ok(quality.errors.some((message) => message.includes('salary range')))
})

test('quality checker warns about vague titles and excessive skills', () => {
  const quality = checkJobQuality({
    title: 'Lead',
    salaryMin: 90000,
    salaryMax: 110000,
    requiredSkills: Array.from({ length: 11 }, (_, index) => `Skill ${index}`),
    responsibilities: [],
  })
  assert.equal(quality.valid, true)
  assert.ok(quality.warnings.some((message) => message.includes('specific title')))
  assert.ok(quality.warnings.some((message) => message.includes('10 required skills')))
})
