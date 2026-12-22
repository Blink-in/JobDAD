import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function OffersPage() {
  const [message, setMessage] = useState('')
  const { data, refetch } = useQuery({
    queryKey: ['offers'],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/offers`, { credentials: 'include' })
      if (!response.ok) throw new Error('Offers unavailable')
      return response.json()
    },
  })
  async function addOffer(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = { company: form.get('company'), role: form.get('role'), salary: Number(form.get('salary')), location: form.get('location'), growth: form.get('growth'), flexibility: form.get('flexibility') }
    const response = await fetch(`${API_URL}/offers`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const data = await response.json()
    if (!response.ok) return setMessage(data.message)
    setMessage('Offer added')
    event.currentTarget.reset()
    refetch()
  }
  return (
    <section>
      <h1>Compare offers</h1>
      <form className="panel form-stack" onSubmit={addOffer}>
        <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" required /></div>
        <div className="field"><label htmlFor="role">Role</label><input id="role" name="role" required /></div>
        <div className="field"><label htmlFor="salary">Annual salary</label><input id="salary" name="salary" type="number" required /></div>
        <div className="field"><label htmlFor="location">Location</label><input id="location" name="location" /></div>
        <div className="field"><label htmlFor="growth">Growth</label><input id="growth" name="growth" /></div>
        <div className="field"><label htmlFor="flexibility">Flexibility</label><input id="flexibility" name="flexibility" /></div>
        {message && <div className="alert">{message}</div>}
        <button className="btn btn-primary">Add offer</button>
      </form>
      {data?.items?.length > 0 && <div className="panel" style={{ marginTop: 16 }}><table className="table"><thead><tr><th>Company</th><th>Role</th><th>Salary</th><th>Location</th><th>Growth</th><th>Flexibility</th></tr></thead><tbody>{data.items.map((offer) => <tr key={offer._id}><td>{offer.company}</td><td>{offer.role}</td><td>${offer.salary?.toLocaleString()}</td><td>{offer.location || '—'}</td><td>{offer.growth || '—'}</td><td>{offer.flexibility || '—'}</td></tr>)}</tbody></table></div>}
    </section>
  )
}
