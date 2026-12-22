import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const schema = z.object({ email: z.string().email('Enter a valid email'), password: z.string().min(8, 'Password must be at least 8 characters') })

export default function SignInPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })
  const submit = async (values) => {
    try { await signIn(values); navigate('/dashboard') } catch (error) { setError('root', { message: error.message }) }
  }
  return <main className="page page-narrow"><div className="auth-card"><span className="eyebrow">Welcome back</span><h1>Sign in</h1><form className="form-stack" onSubmit={handleSubmit(submit)}><div className="field"><label htmlFor="email">Email</label><input id="email" type="email" {...register('email')} />{errors.email && <p className="field-error">{errors.email.message}</p>}</div><div className="field"><label htmlFor="password">Password</label><input id="password" type="password" {...register('password')} />{errors.password && <p className="field-error">{errors.password.message}</p>}</div>{errors.root && <div className="alert alert-error">{errors.root.message}</div>}<button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Signing in...' : 'Sign in'}</button></form><p className="muted" style={{ marginTop: 20 }}><Link to="/forgot-password">Forgot password?</Link> · <Link to="/sign-up">Create account</Link></p></div></main>
}
