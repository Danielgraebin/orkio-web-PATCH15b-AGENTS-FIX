import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuth } from '../state/auth'

export default function Login() {
  const nav = useNavigate()
  const auth = useAuth()
  const [email, setEmail] = useState(auth.email || '')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if (!res.ok) {
        const t = await res.text()
        throw new Error(t || 'Login failed')
      }
      const data = await res.json()
      auth.setSession({ jwt: data.access_token, email: data.user?.email, role: data.user?.role })
      // route by role
      if (data.user?.role === 'admin') nav('/admin/dashboard', { replace: true })
      else nav('/app/chat', { replace: true })
    } catch (e2) {
      setError(e2.message)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <Card>
        <div className="text-lg font-semibold">Sign in</div>
        <div className="mt-1 text-sm text-orkio-300/80">
          Use your account email. The first user created becomes an admin (MVP).
        </div>

        <form className="mt-6 space-y-3" onSubmit={submit}>
          <div>
            <div className="text-xs text-orkio-300/80">Email</div>
            <input
              className="mt-1 w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
          </div>

          <div>
            <div className="text-xs text-orkio-300/80">Password</div>
            <input
              type="password"
              className="mt-1 w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <div className="text-sm text-red-400">{error}</div>}

          <Button className="w-full" type="submit">
            Enter
          </Button>
        </form>

        <div className="mt-6 text-center text-xs text-orkio-300/70">
          <Link className="underline" to="/">Back to landing</Link>
        </div>
      </Card>
    </div>
  )
}
