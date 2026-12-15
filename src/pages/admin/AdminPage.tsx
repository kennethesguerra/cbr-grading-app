import { NavLink, Outlet, useLocation } from 'react-router-dom'

const adminSections = [
  { label: 'Students', to: '/admin/students' },
  { label: 'Groups', to: '/admin/groups' },
  { label: 'Assessments', to: '/admin/assessments' },
  { label: 'Users', to: '/admin/users' },
] as const

export function AdminPage() {
  const location = useLocation()
  const activeSection =
    adminSections.find(({ to }) => location.pathname === to)?.label ?? 'Students'

  return (
    <div className="page admin-page">
      <nav className="admin-menu" aria-label="Administration sections">
        {adminSections.map(({ label, to }) => (
          <NavLink key={to} to={to}>
            {label}
          </NavLink>
        ))}
      </nav>

      <header className="admin-header">
        <span className="eyebrow">Administration</span>
        <h1>{activeSection}</h1>
      </header>

      <section className="admin-main-content">
        <Outlet />
      </section>
    </div>
  )
}


