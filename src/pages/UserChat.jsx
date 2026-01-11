import React, { useEffect, useMemo, useState } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuth } from '../state/auth'

export default function UserChat() {
  const { jwt } = useAuth()
  const [agents, setAgents] = useState([])
  const [agentId, setAgentId] = useState('')
  const [threads, setThreads] = useState([])
  const [threadId, setThreadId] = useState('')
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [log, setLog] = useState([])
  const [useRag, setUseRag] = useState(true)

  const push = (m) => setLog((prev) => [...prev, m])

  async function loadAgents() {
    try {
      const res = await fetch('/api/v1/agents', { headers: { Authorization: `Bearer ${jwt}` } })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setAgents(data)
      if (!agentId && data[0]?.id) setAgentId(data[0].id)
    } catch (e) {
      push(`Load agents error: ${e.message}`)
    }
  }

  async function loadThreads() {
    try {
      const res = await fetch('/api/v1/threads', { headers: { Authorization: `Bearer ${jwt}` } })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setThreads(data)
      if (!threadId && data[0]?.id) setThreadId(data[0].id)
    } catch (e) {
      push(`Load threads error: ${e.message}`)
    }
  }

  useEffect(() => {
    if (jwt) {
      loadAgents()
      loadThreads()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jwt])

  async function createThread() {
    try {
      const res = await fetch('/api/v1/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwt}` },
        body: JSON.stringify({ title: title || 'New thread', agent_id: agentId || null }),
      })
      if (!res.ok) throw new Error(await res.text())
      const t = await res.json()
      setThreadId(t.id)
      setTitle('')
      push(`Thread created: ${t.title} (${t.id})`)
      await loadThreads()
    } catch (e) {
      push(`Thread error: ${e.message}`)
    }
  }

  async function send() {
    const msg = text.trim()
    if (!msg) return
    if (!threadId) {
      push('Create a thread first.')
      return
    }
    setText('')
    push(`You: ${msg}`)
    try {
      const res = await fetch('/api/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwt}`,
          ...(useRag ? { 'X-Orkio-RAG': '1' } : {}),
        },
        body: JSON.stringify({ thread_id: threadId, message: msg }),
      })
      if (!res.ok) throw new Error(await res.text())
      const r = await res.json()
      push(`Orkio: ${r.assistant || ''}`)
      if (r.citations?.length) {
        push(`Citations: ${r.citations.map((c) => c.filename).join(', ')}`)
      }
    } catch (e) {
      push(`Chat error: ${e.message}`)
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Chat</div>
            <div className="mt-1 text-xs text-orkio-300/80">
              Choose an agent, create a thread, and chat. Toggle RAG to use the Knowledge Base.
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-orkio-300/90">
              <input type="checkbox" checked={useRag} onChange={(e) => setUseRag(e.target.checked)} />
              Use RAG
            </label>
            <Button variant="ghost" onClick={loadThreads}>
              Refresh
            </Button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="md:col-span-1">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-xs font-semibold text-orkio-300/90">Agent</div>
              <select
                className="mt-2 w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
                value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
              >
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
              {!agents.length && <div className="mt-2 text-xs text-orkio-300/70">No agents available.</div>}
            </div>

            <div className="mt-3">
              <div className="text-xs font-semibold text-orkio-300/90">Threads</div>
              <div className="mt-2 space-y-2">
                {threads.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setThreadId(t.id)}
                    className={`w-full rounded-xl border border-white/10 px-3 py-2 text-left text-sm ${
                      threadId === t.id ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="font-semibold">{t.title}</div>
                    <div className="text-xs text-orkio-300/70">{t.created_at}</div>
                  </button>
                ))}
                {!threads.length && <div className="text-xs text-orkio-300/70">No threads yet.</div>}
              </div>

              <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-xs font-semibold text-orkio-300/90">New thread</div>
                <input
                  className="mt-2 w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
                  placeholder="Title (e.g., Investor pitch)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <Button className="mt-2 w-full" onClick={createThread}>
                  Create
                </Button>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="flex gap-2">
              <input
                className="flex-1 rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
                placeholder="Type your message…"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') send()
                }}
                disabled={!jwt}
              />
              <Button onClick={send} disabled={!jwt}>
                Send
              </Button>
            </div>

            <Card className="mt-3">
              <div className="text-sm font-semibold">Conversation</div>
              <pre className="mt-3 min-h-[280px] whitespace-pre-wrap text-sm text-orkio-200/90">{log.join('\n')}</pre>
            </Card>
          </div>
        </div>
      </Card>
    </div>
  )
}
