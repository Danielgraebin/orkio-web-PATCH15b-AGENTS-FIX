import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import UserChat from './pages/UserChat'
import KnowledgeBase from './pages/KnowledgeBase'
import Workflows from './pages/Workflows'
import AdminDashboard from './pages/AdminDashboard'
import AdminTenants from './pages/AdminTenants'
import AdminUsers from './pages/AdminUsers'
import AdminAgents from './pages/AdminAgents'
import { AppShell } from './components/AppShell'
import { useAuth } from './state/auth'

function RequireAuth({ children }) {
  const { jwt } = useAuth()
  if (!jwt) return <Navigate to="/login" replace />
  return children
}

function RequireAdmin({ children }) {
  const { role } = useAuth()
  if (role !== 'admin') return <Navigate to="/app/chat" replace />
  return children
}

export default function AppRoutes() {
  const auth = useAuth()

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/app"
        element={
          <RequireAuth>
            <AppShell title="Orkio — User Console" onLogout={() => auth.clear()} />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/app/chat" replace />} />
        <Route path="chat" element={<UserChat />} />
        <Route path="knowledge" element={<KnowledgeBase />} />
        <Route path="workflows" element={<Workflows />} />
      </Route>

      <Route
        path="/admin"
        element={
          <RequireAuth>
            <RequireAdmin>
              <AppShell title="Orkio — Admin Console" onLogout={() => auth.clear()} />
            </RequireAdmin>
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="tenants" element={<AdminTenants />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="agents" element={<AdminAgents />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
