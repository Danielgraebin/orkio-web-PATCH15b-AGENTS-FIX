import React, { createContext, useContext, useMemo, useState } from 'react'

const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [jwt, setJwt] = useState(() => localStorage.getItem('orkio_jwt') || '')
  const [email, setEmail] = useState(() => localStorage.getItem('orkio_email') || '')
  const [role, setRole] = useState(() => localStorage.getItem('orkio_role') || '')

  const value = useMemo(
    () => ({
      jwt,
      email,
      role,
      setSession: ({ jwt, email, role }) => {
        setJwt(jwt)
        setEmail(email || '')
        setRole(role || '')
        localStorage.setItem('orkio_jwt', jwt || '')
        localStorage.setItem('orkio_email', email || '')
        localStorage.setItem('orkio_role', role || '')
      },
      clear: () => {
        setJwt('')
        setEmail('')
        setRole('')
        localStorage.removeItem('orkio_jwt')
        localStorage.removeItem('orkio_email')
        localStorage.removeItem('orkio_role')
      },
    }),
    [jwt, email, role]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAuth must be used within AuthProvider')
  return v
}
