import React from 'react'
import { Card } from '../components/ui/Card'

export default function Page() {
  return (
    <Card>
      <div className="text-sm font-semibold">Admin Dashboard</div>
      <div className="mt-2 text-sm text-orkio-300/90">Usage metrics, costs, latency, errors, and operational health.</div>
      <div className="mt-4 text-xs text-orkio-300/70">This page will be implemented in the next patches.</div>
    </Card>
  )
}
