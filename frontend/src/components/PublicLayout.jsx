import { Link, Outlet } from 'react-router-dom'
import { BriefcaseBusiness } from 'lucide-react'

export default function PublicLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand"><span className="brand-mark"><BriefcaseBusiness size={17} /></span>Jobdad</Link>
        <nav className="nav-links" aria-label="Primary">
          <Link to="/jobs">Find jobs</Link>
          <Link to="/sign-in">Sign in</Link>
          <Link to="/sign-up" className="btn btn-primary btn-small">Create account</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}
