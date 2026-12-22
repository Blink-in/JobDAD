import { Link } from 'react-router-dom'

export default function VerificationPage() {
  return <main className="page page-narrow"><div className="auth-card"><span className="eyebrow">Verify your account</span><h1>Check your inbox</h1><p className="lead">Enter the 6-digit code sent to your email and phone. Your account is almost ready.</p><form className="form-stack" style={{ marginTop: 24 }}><div className="field"><label htmlFor="code">Verification code</label><input id="code" inputMode="numeric" maxLength="6" placeholder="000000" /></div><button className="btn btn-primary">Verify account</button></form><p className="muted" style={{ marginTop: 20 }}><Link to="/dashboard">Continue to dashboard</Link></p></div></main>
}
