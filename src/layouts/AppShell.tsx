import { useState } from 'react'
import {
  BarChart3,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
  UserCog,
  X,
} from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { ThemeToggle } from '../components/ThemeToggle'

const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Rating', to: '/rating', icon: BarChart3 },
  { label: 'Admin', to: '/admin', icon: UserCog}
]

export function AppShell() {
  const { session, signOut } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          className="icon-button mobile-menu"
          type="button"
          onClick={() => setSidebarOpen((open) => !open)}
          aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={sidebarOpen}
        >
          {sidebarOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <NavLink className="brand" to="/dashboard" aria-label="Marka dashboard">
          <span className="brand-mark">
            <GraduationCap aria-hidden="true" />
          </span>
          <span>Marka</span>
        </NavLink>

        <div className="topbar-actions">
          <NavLink
            className="profile-link"
            to="/profile"
            onClick={() => setSidebarOpen(false)}
          >
            <span className="avatar">{session?.user.initials}</span>
            <span className="profile-copy">
              <strong>{session?.user.displayName}</strong>
              <small>Profile</small>
            </span>
            <ChevronRight aria-hidden="true" />
          </NavLink>
          <button className="text-button" type="button" onClick={handleSignOut}>
            <LogOut aria-hidden="true" />
            <span>Logout</span>
          </button>
          <ThemeToggle />
        </div>
      </header>

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <nav aria-label="Primary navigation">
          <p className="nav-label">Workspace</p>
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <UserRound aria-hidden="true" />
          <div>
            <strong>Professor workspace</strong>
            <span>Authenticated workspace</span>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
