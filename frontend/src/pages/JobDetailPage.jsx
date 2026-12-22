import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { CheckCircle2, Clock3, ShieldCheck } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function JobDetailPage() {
  const { id } = useParams()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['job', id],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/jobs/${id}`)
      if (!response.ok) throw new Error('Job unavailable')
      return response.json()
    },
  })
  if (isLoading) return <main className="page"><div className="panel">Loading role details...</div></main>
  if (isError || !data?.job) return <main className="page"><div className="panel alert-error">This role is unavailable or has closed.</div></main>
  const job = data.job
  return (
    <main className="page">
      <Link to="/jobs" className="muted">← All jobs</Link>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, marginTop: 24 }}>
        <article>
          <span className="eyebrow">{job.company?.name}</span>
          <h1>{job.title}</h1>
          <p className="lead">{job.location || 'Location flexible'} · {job.workMode} · {job.jobType}</p>
          <h2>What you will do</h2>
          <p className="lead">{job.description}</p>
          <h2>Required skills</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{job.requiredSkills?.map((skill) => <span className="status" key={skill}>{skill}</span>)}</div>
        </article>
        <aside>
          <div className="hero-panel">
            <span className="eyebrow">Transparency Card</span>
            <h2>${job.salaryMin?.toLocaleString()}–${job.salaryMax?.toLocaleString()}</h2>
            <p className="muted">Salary range · {job.currency}</p>
            <div className="metric-grid" style={{ marginTop: 20 }}>
              <div className="metric"><Clock3 size={18} /><strong>{job.transparency?.medianDaysToReply ?? '—'} days</strong><span>Median reply</span></div>
              <div className="metric"><CheckCircle2 size={18} /><strong>{job.transparency?.responseRate ?? '—'}%</strong><span>Response rate</span></div>
              <div className="metric"><ShieldCheck size={18} /><strong>{job.transparency?.averageRating ?? 'Not enough'}</strong><span>Average rating</span></div>
              <div className="metric"><strong>{job.transparency?.ghostingRate ?? '—'}%</strong><span>Ghosting rate</span></div>
            </div>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }}>Apply with Jobdad</button>
        </aside>
      </div>
    </main>
  )
}
