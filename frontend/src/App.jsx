import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import AppLayout from './components/AppLayout'
import PublicLayout from './components/PublicLayout'
import LandingPage from './pages/LandingPage'
import JobSearchPage from './pages/JobSearchPage'
import JobDetailPage from './pages/JobDetailPage'
import PostJobPage from './pages/PostJobPage'
import ApplicationsPage from './pages/ApplicationsPage'
import PipelinePage from './pages/PipelinePage'
import OffersPage from './pages/OffersPage'
import SavedPage from './pages/SavedPage'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import VerificationPage from './pages/VerificationPage'
import DashboardPage from './pages/DashboardPage'
import PlaceholderPage from './pages/PlaceholderPage'

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="page-loading">Loading your workspace...</div>
  if (!user) return <Navigate to="/sign-in" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return children
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/jobs" element={<JobSearchPage />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route path="/sign-in" element={user ? <Navigate to="/dashboard" /> : <SignInPage />} />
        <Route path="/sign-up" element={user ? <Navigate to="/dashboard" /> : <SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/verification" element={<VerificationPage />} />
      </Route>
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="/profile" element={<PlaceholderPage title="Profile evidence" />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/messages" element={<PlaceholderPage title="Messages" />} />
        <Route path="/post-job" element={<ProtectedRoute roles={['recruiter', 'admin']}><PostJobPage /></ProtectedRoute>} />
        <Route path="/my-jobs" element={<ProtectedRoute roles={['recruiter', 'admin']}><PlaceholderPage title="My jobs" /></ProtectedRoute>} />
        <Route path="/pipeline" element={<ProtectedRoute roles={['recruiter', 'admin']}><PipelinePage /></ProtectedRoute>} />
        <Route path="/company" element={<ProtectedRoute roles={['recruiter', 'admin']}><PlaceholderPage title="Company profile" /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute roles={['recruiter', 'admin']}><PlaceholderPage title="Analytics" /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute roles={['admin']}><PlaceholderPage title="Admin moderation" /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>
}
