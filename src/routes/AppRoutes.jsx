import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from '../pages/Home'
import AboutPage from '../pages/About'
import MenuPage from '../pages/Menu'
import LoginPage from '../pages/Login'
import AdminPage from '../pages/Admin'
import KasirPage from '../pages/Kasir'
import ProtectedRoute from './ProtectedRoute'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/order" element={<MenuPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Protected dashboards */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/kasir"
        element={
          <ProtectedRoute allowedRoles={['kasir', 'admin']}>
            <KasirPage />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
