import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const schema = z.object({ name: z.string().min(2, 'Enter your name'), email: z.string().email('Enter a valid email'), phone: z.string().min(7, 'Enter a valid phone'), password: z.string().min(8, 'Use at least 8 characters'), role: z.enum(['seeker', 'recruiter']) })

export default function SignUpPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, watch, setError, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { role: 'seeker' } })
  const role = watch('role')
  const submit = async (values) => {
    try { await signUp(values); navigate('/verification') } catch (error) { setError('root', { message: error.message }) }
  }
  return <main className="page page-narrow"><div className="auth-card"><span className="eyebrow">Start with the right workspace</span><h1>Create account</h1><form className="form-stack" onSubmit={handleSubmit(submit)}><div className="field"><label htmlFor="name">Full name</label><input id="name" {...register('name')} />{errors.name && <p className="field-error">{errors.name.message}</p>}</div><div className="field"><label htmlFor="email">Email</label><input id="email" type="email" {...register('email')} />{errors.email && <p className="field-error">{errors.email.message}</p>}</div><div className="field"><label htmlFor="phone">Phone</label><input id="phone" {...register('phone')} />{errors.phone && <p className="field-error">{errors.phone.message}</p>}</div><div className="field"><label htmlFor="password">Password</label><input id="password" type="password" {...register('password')} />{errors.password && <p className="field-error">{errors.password.message}</p>}</div><div><label style={{ fontSize: 13, fontWeight: 700 }}>I want to</label><div className="role-grid" style={{ marginTop: 6 }}><label className={`role-option ${role === 'seeker' ? 'selected' : ''}`}><input type="radio" value="seeker" {...register('role')} />Find work</label><label className={`role-option ${role === 'recruiter' ? 'selected' : ''}`}><input type="radio" value="recruiter" {...register('role')} />Hire people</label></div></div>{errors.root && <div className="alert alert-error">{errors.root.message}</div>}<button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Creating account...' : 'Create account'}</button></form></div></main>
}
