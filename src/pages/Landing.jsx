import React from 'react'
import orkioLogo from '../assets/orkio-logo.png'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const nav = useNavigate()

  return (
    <div className="min-h-screen bg-orkio-950 text-orkio-200">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <div className="flex items-center gap-3">
          <img src={orkioLogo} alt="Orkio" className="h-10 w-10" />
          <div>
            <div className="text-lg font-bold tracking-wide">ORKIO</div>
            <div className="text-xs text-orkio-300/80">PATROAI — Operational Copilot</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => nav('/app')}>Sign in</Button>
          <Button onClick={() => nav('/app')}>Open Console</Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16">
        <section className="grid grid-cols-1 gap-6 py-12 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Turn context into execution — <span className="text-transparent bg-clip-text bg-gradient-to-r from-orkio-purple to-orkio-purple2">fast</span>.
            </h1>
            <p className="mt-4 text-base text-orkio-300/90">
              Orkio is PATROAI’s operational copilot. Ask questions, create threads per project, and keep governance with clear workflows.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => nav('/app')}>Get started</Button>
              <Button variant="ghost" onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>
                How it works
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3 text-xs text-orkio-300/80">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Multi-tenant ready</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Audit-friendly</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">RAG roadmap</span>
            </div>
          </div>

          <Card className="p-8">
            <div className="text-sm font-semibold">What you can do today</div>
            <ul className="mt-4 space-y-3 text-sm text-orkio-300/90">
              <li>• Create a new conversation thread for each objective</li>
              <li>• Chat with Orkio and keep a clean context per thread</li>
              <li>• Move to Streaming + RAG in the next patches</li>
            </ul>
            <div className="mt-6">
              <Button className="w-full" onClick={() => nav('/app')}>Open the Console</Button>
            </div>
          </Card>
        </section>

        <section id="how" className="py-10">
          <div className="mb-6 text-sm font-semibold text-orkio-200">How it works</div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card>
              <div className="text-sm font-semibold">1) Sign in</div>
              <div className="mt-2 text-sm text-orkio-300/90">Start a session and get a JWT for API access.</div>
            </Card>
            <Card>
              <div className="text-sm font-semibold">2) Create a thread</div>
              <div className="mt-2 text-sm text-orkio-300/90">Keep contexts separated per project or topic.</div>
            </Card>
            <Card>
              <div className="text-sm font-semibold">3) Execute</div>
              <div className="mt-2 text-sm text-orkio-300/90">Chat, iterate, then evolve to workflows and RAG.</div>
            </Card>
          </div>
        </section>

        <section className="py-10">
          <div className="mb-6 text-sm font-semibold text-orkio-200">Security & Governance</div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <div className="text-sm font-semibold">Isolation</div>
              <div className="mt-2 text-sm text-orkio-300/90">
                Designed for multi-tenant separation, role-based access and audit trails.
              </div>
            </Card>
            <Card>
              <div className="text-sm font-semibold">Operational transparency</div>
              <div className="mt-2 text-sm text-orkio-300/90">
                Clear logging and predictable contracts between UI and API.
              </div>
            </Card>
          </div>
        </section>

        <section className="py-10">
          <Card className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="text-lg font-bold">Ready to operate with Orkio?</div>
              <div className="mt-1 text-sm text-orkio-300/90">Open the console and start your first thread.</div>
            </div>
            <Button onClick={() => nav('/app')}>Open Console</Button>
          </Card>
        </section>
      </main>
    </div>
  )
}
