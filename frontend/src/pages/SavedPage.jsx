import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function SavedPage() {
  const [name, setName] = useState('')
  const [query, setQuery] = useState('')
  const { data, refetch } = useQuery({
    queryKey: ['saved-searches'],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/saved-searches`, { credentials: 'include' })
      if (!response.ok) throw new Error('Saved searches unavailable')
      return response.json()
    },
  })
  async function save(event) {
    event.preventDefault()
    await fetch(`${API_URL}/saved-searches`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, filters: { q: query } }) })
    setName('')
    setQuery('')
    refetch()
  }
  return (
    <section>
      <h1>Saved jobs & searches</h1>
      <form className="panel form-stack" onSubmit={save}>
        <div className="field"><label htmlFor="search-name">Search name</label><input id="search-name" value={name} onChange={(event) => setName(event.target.value)} required /></div>
        <div className="field"><label htmlFor="search-query">Keyword filters</label><input id="search-query" value={query} onChange={(event) => setQuery(event.target.value)} required /></div>
        <button className="btn btn-primary">Save search with email alerts</button>
      </form>
      <div className="panel" style={{ marginTop: 16 }}>{data?.items?.length ? data.items.map((item) => <p key={item._id}><strong>{item.name}</strong> · {item.filters?.q || 'All jobs'} · alerts {item.emailAlerts ? 'on' : 'off'}</p>) : <p className="muted">No saved searches yet.</p>}</div>
    </section>
  )
}
