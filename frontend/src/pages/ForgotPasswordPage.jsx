import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  return <main className="page page-narrow"><div className="auth-card"><span className="eyebrow">Account recovery</span><h1>Reset your password</h1>{sent ? <div className="alert">If an account uses that email, a reset link is on its way.</div> : <form className="form-stack" onSubmit={(event) => { event.preventDefault(); setSent(true) }}><div className="field"><label htmlFor="email">Email</label><input id="email" type="email" required /></div><button className="btn btn-primary">Send reset link</button></form>}<p className="muted" style={{ marginTop: 20 }}><Link to="/sign-in">Back to sign in</Link></p></div></main>
}
