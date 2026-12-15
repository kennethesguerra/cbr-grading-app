import { Mail, ShieldCheck, UserRound } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

export function ProfilePage() {
  const { session } = useAuth()
  const user = session?.user

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">Account</span>
          <h1>Profile</h1>
          <p>Review your professor workspace identity.</p>
        </div>
      </header>

      <section className="profile-card">
        <div className="profile-identity">
          <span className="profile-avatar">{user?.initials}</span>
          <div>
            <h2>{user?.displayName}</h2>
            <p>Professor</p>
          </div>
        </div>
        <dl className="profile-details">
          <div>
            <dt>
              <Mail aria-hidden="true" />
              Email address
            </dt>
            <dd>{user?.email}</dd>
          </div>
          <div>
            <dt>
              <UserRound aria-hidden="true" />
              Account type
            </dt>
            <dd>Professor account</dd>
          </div>
          <div>
            <dt>
              <ShieldCheck aria-hidden="true" />
              Session
            </dt>
            <dd>Managed securely by Supabase</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
