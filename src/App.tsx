import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import { AppShell } from './layouts/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { LoadingScreen, LoginPage } from './pages/LoginPage'
import { ProfilePage } from './pages/ProfilePage'
import { RatingPage } from './pages/RatingPage'
import { AdminPage } from './pages/admin/AdminPage'
import { AssessmentsPage } from './pages/admin/AssessmentsPage'
import { GroupsPage } from './pages/admin/GroupsPage'
import { StudentsPage } from './pages/admin/StudentsPage'
import { UsersPage } from './pages/admin/UsersPage'

function ProtectedRoutes() {
  const { session, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <LoadingScreen />
  if (!session) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return <AppShell />
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoutes />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/rating" element={<RatingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />}>
          <Route index element={<Navigate to="students" replace />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="groups" element={<GroupsPage />} />
          <Route path="assessments" element={<AssessmentsPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
