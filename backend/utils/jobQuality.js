function checkJobQuality(job) {
  const warnings = []
  const errors = []
  if (!job.salaryMin || !job.salaryMax) errors.push('A salary range is required before publishing.')
  if (job.salaryMin > job.salaryMax) errors.push('Minimum salary cannot exceed maximum salary.')
  if (!job.title || job.title.trim().split(/\s+/).length < 2) warnings.push('Use a specific title with a role and level.')
  if ((job.requiredSkills || []).length > 10) warnings.push('More than 10 required skills can deter strong candidates.')
  if (!(job.responsibilities || []).length) warnings.push('Add clear responsibilities so candidates know what they will do.')
  return { valid: errors.length === 0, errors, warnings }
}

module.exports = { checkJobQuality }
