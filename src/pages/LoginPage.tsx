import { useState, type FormEvent } from 'react'
import { ArrowRight, GraduationCap, LockKeyhole, Mail } from 'lucide-react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { ThemeToggle } from '../components/ThemeToggle'

export function LoginPage() {
  const { session, isLoading, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isLoading) return <LoadingScreen />
  if (session) return <Navigate to="/dashboard" replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await signIn({ email, password })
      const destination =
        (location.state as { from?: string } | null)?.from ?? '/dashboard'
      navigate(destination, { replace: true })
    } catch (signInError) {
      setError(
        signInError instanceof Error ? signInError.message : 'Unable to sign in.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <header className="public-topbar">
        <div className="brand">
          <span className="brand-mark">
            <GraduationCap aria-hidden="true" />
          </span>
          <span>Marka</span>
        </div>
        <div className="public-actions">
          <span>Professor portal</span>
          <ThemeToggle />
        </div>
      </header>

      <main className="login-main">
        <section className="login-intro" aria-labelledby="welcome-title">
          <span className="eyebrow">Thoughtful assessment, simplified</span>
          <h1 id="welcome-title">
            More time teaching.
            <br />
            Less time grading.
          </h1>
          <p>
            A calm, focused workspace for managing assessments, feedback, and
            student progress.
          </p>
          <div className="intro-detail">
            <span>01</span>
            <p>
              <strong>Built for academic work</strong>
              Clear tools and dependable workflows for every course.
            </p>
          </div>
        </section>

        <section className="login-card" aria-labelledby="sign-in-title">
          <div>
            <span className="eyebrow">Welcome back</span>
            <h2 id="sign-in-title">Sign in to Marka</h2>
            <p>Use the email and password for your Marka account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <Mail aria-hidden="true" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="professor@university.edu"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="label-row">
              <label htmlFor="password">Password</label>
              <button type="button" className="link-button" disabled>
                Forgot password?
              </button>
            </div>
            <div className="input-wrap">
              <LockKeyhole aria-hidden="true" />
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button className="primary-button" type="submit" disabled={isSubmitting}>
              <span>{isSubmitting ? 'Signing in…' : 'Sign in'}</span>
              <ArrowRight aria-hidden="true" />
            </button>
          </form>

          <p className="privacy-note">
            Authentication is securely managed by Supabase.
          </p>
        </section>
      </main>
    </div>
  )
}

export function LoadingScreen() {
  return (
    <div className="loading-screen" role="status">
      <span className="brand-mark">
        <GraduationCap aria-hidden="true" />
      </span>
      <span>Loading Marka…</span>
    </div>
  )
}
