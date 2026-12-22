import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function fetchJobs(q) {
  const response = await fetch(`${API_URL}/jobs?q=${encodeURIComponent(q)}&limit=12`)
  if (!response.ok) throw new Error('Jobs could not be loaded')
  return response.json()
}

export default function JobSearchPage() {
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState('')
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['jobs', search],
    queryFn: () => fetchJobs(search),
  })

  return (
    <main className="page">
      <span className="eyebrow">Job search</span>
      <h1>Find work with the facts in view.</h1>
      <form className="panel" style={{ display: 'flex', gap: 12, marginBottom: 24 }} onSubmit={(event) => { event.preventDefault(); setSearch(query) }}>
        <div className="field" style={{ flex: 1 }}><label htmlFor="keywords">Keywords</label><input id="keywords" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Role, skill or company" /></div>
        <button className="btn btn-primary" style={{ alignSelf: 'end' }}><Search size={16} /> Search</button>
      </form>
      {isLoading && <div className="panel">Loading open roles...</div>}
      {isError && <div className="panel alert-error">Jobs could not be loaded. <button className="btn btn-secondary btn-small" onClick={() => refetch()}>Try again</button></div>}
      {data?.items?.length === 0 && <div className="panel"><h3>No roles match yet</h3><p className="muted">Try a broader keyword or check back soon.</p></div>}
      {data?.items?.map((job) => (
        <Link to={`/jobs/${job._id}`} className="panel" key={job._id} style={{ display: 'block', marginBottom: 12 }}>
          <h3>{job.title}</h3>
          <p className="muted">{job.company?.name} · {job.location || 'Location flexible'} · {job.workMode}</p>
          <p><strong>${job.salaryMin?.toLocaleString()}–${job.salaryMax?.toLocaleString()}</strong> · {job.experienceLevel}</p>
        </Link>
      ))}
    </main>
  )
}
