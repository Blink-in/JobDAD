import { Link, NavLink, Outlet } from 'react-router-dom'
import { BriefcaseBusiness, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AppLayout() {
  const { user, signOut } = useAuth()
  const seekerLinks = [['/dashboard', 'Overview'], ['/applications', 'Applications'], ['/saved', 'Saved'], ['/profile', 'Profile'], ['/offers', 'Offers'], ['/messages', 'Messages']]
  const recruiterLinks = [['/dashboard', 'Overview'], ['/post-job', 'Post a job'], ['/my-jobs', 'My jobs'], ['/pipeline', 'Pipeline'], ['/company', 'Company'], ['/analytics', 'Analytics'], ['/messages', 'Messages']]
  const links = user?.role === 'recruiter' || user?.role === 'admin' ? recruiterLinks : seekerLinks
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <Link to="/" className="brand"><span className="brand-mark"><BriefcaseBusiness size={17} /></span>Jobdad</Link>
        <nav className="sidebar-nav" aria-label="Dashboard">
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        </nav>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div><span className="eyebrow">{user?.role} workspace</span><h1>Good to see you, {user?.name?.split(' ')[0]}</h1></div>
          <button className="btn btn-secondary btn-small" onClick={signOut}><LogOut size={15} /> Sign out</button>
        </header>
        <Outlet />
      </main>
    </div>
  )
}
