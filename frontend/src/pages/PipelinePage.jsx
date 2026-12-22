import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function PipelinePage() {
  const [jobId, setJobId] = useState('')
  const { data, isLoading, isError } = useQuery({
    queryKey: ['pipeline', jobId],
    enabled: Boolean(jobId),
    queryFn: async () => {
      const response = await fetch(`${API_URL}/applications/job/${jobId}`, { credentials: 'include' })
      if (!response.ok) throw new Error('Pipeline unavailable')
      return response.json()
    },
  })
  return (
    <section>
      <h1>Candidate pipeline</h1>
      <div className="panel" style={{ marginBottom: 16 }}>
        <div className="field"><label htmlFor="job-id">Job ID</label><input id="job-id" value={jobId} onChange={(event) => setJobId(event.target.value)} placeholder="Paste the job ID" /></div>
      </div>
      {!jobId && <div className="panel"><p className="muted">Enter a job ID to load its candidate stages.</p></div>}
      {isLoading && <div className="panel">Loading candidate pipeline...</div>}
      {isError && <div className="panel alert-error">This job or pipeline could not be loaded.</div>}
      {data?.items?.length === 0 && <div className="panel">No applicants yet.</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {data?.items?.map((application) => (
          <article className="panel" key={application._id}>
            <h3>{application.seeker?.name}</h3>
            <p className="muted">{application.seeker?.email}</p>
            <span className="status">{application.status}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
