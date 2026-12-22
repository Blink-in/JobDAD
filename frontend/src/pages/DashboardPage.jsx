import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
  const { user } = useAuth()
  const recruiter = user?.role === 'recruiter' || user?.role === 'admin'
  return <>
    <section className="stat-grid">{(recruiter ? [['12', 'Open roles'], ['48', 'Applicants'], ['2.8d', 'First response'], ['4.5', 'Rating']] : [['6', 'Active applications'], ['3', 'Upcoming interviews'], ['14', 'Saved jobs'], ['72%', 'Profile strength']]).map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span className="muted">{label}</span></div>)}</section>
    <div className="panel-grid"><section className="panel"><h2>{recruiter ? 'Hiring funnel' : 'Application activity'}</h2><table className="table"><thead><tr><th>{recruiter ? 'Stage' : 'Role'}</th><th>{recruiter ? 'Candidates' : 'Status'}</th><th>Updated</th></tr></thead><tbody>{(recruiter ? [['Applied', '48', 'Today'], ['Interview', '12', 'Yesterday'], ['Offer', '4', '2 days ago']] : [['Product Designer', 'Interview', 'Today'], ['Research Lead', 'Viewed', 'Yesterday'], ['UX Strategist', 'Applied', '3 days ago']]).map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{i === 1 ? <span className="status">{cell}</span> : cell}</td>)}</tr>)}</tbody></table></section><aside className="panel"><h2>{recruiter ? 'Needs attention' : 'Profile strength'}</h2><p className="muted">{recruiter ? 'Two roles expire within 7 days.' : 'Add a project link to reach 80%.'}</p><div style={{ height: 8, background: '#e2e6e2', borderRadius: 99, marginTop: 24 }}><div style={{ width: recruiter ? '68%' : '72%', height: '100%', background: 'var(--accent)', borderRadius: 99 }} /></div></aside></div>
  </>
}
