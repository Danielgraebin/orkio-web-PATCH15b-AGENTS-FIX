import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import orkioLogo from '../assets/orkio-logo.png'
import { Button } from './ui/Button'

export function AppShell({ title = 'Orkio Console', onLogout }) {
  const nav = useNavigate()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-orkio-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <img src={orkioLogo} alt="Orkio" className="h-8 w-8" />
            <div className="text-sm font-semibold tracking-wide text-orkio-200">{title}</div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => nav('/')}>Landing</Button>
            <Button variant="ghost" onClick={() => nav('/app')}>User</Button>
            <Button variant="ghost" onClick={() => nav('/admin')}>Admin</Button>
            <Button variant="soft" onClick={onLogout}>Logout</Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-4 px-4 py-6">
        <aside className="col-span-12 md:col-span-3">
          <nav className="space-y-2">
            <NavLink
              to="/app/chat"
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-sm border border-white/10 ${isActive ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`
              }
            >
              Chat
            </NavLink>
            <NavLink
              to="/app/knowledge"
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-sm border border-white/10 ${isActive ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`
              }
            >
              Knowledge Base (RAG)
            </NavLink>
            <NavLink
              to="/app/workflows"
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-sm border border-white/10 ${isActive ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`
              }
            >
              Workflows
            </NavLink>
            <div className="pt-3 text-xs text-orkio-300/80">Admin</div>
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-sm border border-white/10 ${isActive ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/admin/tenants"
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-sm border border-white/10 ${isActive ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`
              }
            >
              Tenants
            </NavLink>
            <NavLink
              to="/admin/users"
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-sm border border-white/10 ${isActive ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`
              }
            >
              Users
            </NavLink>
<NavLink
  to="/admin/agents"
  className={({ isActive }) =>
    `block rounded-xl px-3 py-2 text-sm border border-white/10 ${isActive ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`
  }
>
  Agents
</NavLink>

          </nav>
        </aside>

        <main className="col-span-12 md:col-span-9">
          <Outlet />
        </main>
      </div>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-orkio-300/70">
        © {new Date().getFullYear()} Orkio — PATROAI
      </footer>
    </div>
  )
}
