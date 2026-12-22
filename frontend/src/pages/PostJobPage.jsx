import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function PostJobPage() {
  const { user } = useAuth()
  const [message, setMessage] = useState('')
  const [quality, setQuality] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setSubmitting(true)
    const form = new FormData(event.currentTarget)
    const body = {
      company: form.get('company'),
      title: form.get('title'),
      description: form.get('description'),
      responsibilities: [form.get('responsibilities')],
      requiredSkills: form.get('skills').split(',').map((item) => item.trim()).filter(Boolean),
      location: form.get('location'),
      workMode: form.get('workMode'),
      salaryMin: Number(form.get('salaryMin')),
      salaryMax: Number(form.get('salaryMax')),
      status: 'published',
    }
    try {
      const qualityResponse = await fetch(`${API_URL}/jobs/quality-check`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const qualityData = await qualityResponse.json()
      setQuality(qualityData.quality)
      if (!qualityData.quality.valid) return
      const response = await fetch(`${API_URL}/jobs`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message)
      setMessage(`Published ${data.job.title}`)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main>
      <span className="eyebrow">{user?.role} publishing</span>
      <h1>Post a job</h1>
      <form className="panel form-stack" onSubmit={submit}>
        <div className="field"><label htmlFor="company">Company ID</label><input id="company" name="company" required /></div>
        <div className="field"><label htmlFor="title">Job title</label><input id="title" name="title" required /></div>
        <div className="field"><label htmlFor="description">Description</label><textarea id="description" name="description" rows="5" required /></div>
        <div className="field"><label htmlFor="responsibilities">Key responsibility</label><input id="responsibilities" name="responsibilities" required /></div>
        <div className="field"><label htmlFor="skills">Required skills (comma separated)</label><input id="skills" name="skills" required /></div>
        <div className="field"><label htmlFor="location">Location</label><input id="location" name="location" /></div>
        <div className="field"><label htmlFor="workMode">Work mode</label><select id="workMode" name="workMode"><option value="remote">Remote</option><option value="hybrid">Hybrid</option><option value="onsite">On-site</option></select></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field"><label htmlFor="salaryMin">Minimum salary</label><input id="salaryMin" name="salaryMin" type="number" required /></div>
          <div className="field"><label htmlFor="salaryMax">Maximum salary</label><input id="salaryMax" name="salaryMax" type="number" required /></div>
        </div>
        {quality && <div className={quality.valid ? 'alert' : 'alert alert-error'}>{quality.errors.concat(quality.warnings).join(' ')}</div>}
        {message && <div className="alert">{message}</div>}
        <button className="btn btn-primary" disabled={submitting}>{submitting ? 'Checking quality...' : 'Run quality check & publish'}</button>
      </form>
    </main>
  )
}
