import { useQuery } from '@tanstack/react-query'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function ApplicationsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/applications/mine`, { credentials: 'include' })
      if (!response.ok) throw new Error('Applications unavailable')
      return response.json()
    },
  })
  if (isLoading) return <div className="panel">Loading your application timeline...</div>
  if (isError) return <div className="panel alert-error">Applications could not be loaded.</div>
  if (!data?.items?.length) return <div className="panel"><h2>Your application tracker is ready</h2><p className="muted">Applications you submit will appear here with a timestamped timeline.</p></div>
  return (
    <section>
      <h1>Applications</h1>
      {data.items.map((application) => (
        <article className="panel" key={application._id} style={{ marginBottom: 12 }}>
          <h2>{application.job?.title}</h2>
          <p className="muted">{application.job?.location || 'Location flexible'} · Applied {new Date(application.createdAt).toLocaleDateString()}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
            {application.statusHistory?.map((entry, index) => <span className="status" key={index}>{entry.status} · {new Date(entry.changedAt).toLocaleDateString()}</span>)}
          </div>
        </article>
      ))}
    </section>
  )
}
