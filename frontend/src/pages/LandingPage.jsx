import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'

export default function LandingPage() {
  return (
    <>
      <main className="page hero">
        <div><span className="eyebrow">Hiring without the guesswork</span><h1>Know where you stand. Every step of the way.</h1><p className="lead">Jobdad gives job seekers and recruiters a clear, evidence-based path from first application to final offer.</p><div style={{ display: 'flex', gap: 12, marginTop: 32 }}><Link to="/jobs" className="btn btn-primary">Explore jobs <ArrowRight size={17} /></Link><Link to="/sign-up" className="btn btn-secondary">Create account</Link></div></div>
        <aside className="hero-panel" aria-label="Transparency example"><span className="eyebrow">Transparency Card</span><h2>Senior Product Designer</h2><p className="muted">Northstar Labs · Hybrid · Austin</p><div className="metric-grid" style={{ marginTop: 24 }}><div className="metric"><strong>$118k–$142k</strong><span>Salary range</span></div><div className="metric"><strong>2.4 days</strong><span>Median response</span></div><div className="metric"><strong>86%</strong><span>Response rate</span></div><div className="metric"><strong>4.6 / 5</strong><span>3 verified ratings</span></div></div></aside>
      </main>
      <section className="section"><div className="section-inner"><span className="eyebrow">Built for trust</span><h2>Clear evidence, not empty promises.</h2><div className="feature-grid"><article className="feature"><ShieldCheck /><h3>Transparent postings</h3><p>Salary, response rates, hiring stages and confirmed dates are visible before you apply.</p></article><article className="feature"><CheckCircle2 /><h3>Honest match reasons</h3><p>See exactly which skills, experience, salary and location factors make a role a fit.</p></article><article className="feature"><ArrowRight /><h3>No guessing games</h3><p>Every application status includes a timestamp, so both sides know what happened and when.</p></article></div></div></section>
    </>
  )
}
