import React, { useEffect, useMemo, useState } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuth } from '../state/auth'

function TextArea({ value, onChange, placeholder }) {
  return (
    <textarea
      className="mt-1 w-full min-h-[140px] rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}

export default function AdminAgents() {
  const { jwt } = useAuth()
  const [agents, setAgents] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [docs, setDocs] = useState([])
  const [log, setLog] = useState('')

  const selected = useMemo(() => agents.find((a) => a.id === selectedId), [agents, selectedId])

  async function loadAgents() {
    setLog('')
    const res = await fetch('/api/v1/admin/agents', { headers: { Authorization: `Bearer ${jwt}` } })
    if (!res.ok) throw new Error(await res.text())
    const data = await res.json()
    setAgents(data)
    if (!selectedId && data[0]?.id) setSelectedId(data[0].id)
  }

  async function loadAgentDocs(agentId) {
    const res = await fetch(`/api/v1/admin/agents/${agentId}/documents`, { headers: { Authorization: `Bearer ${jwt}` } })
    if (!res.ok) throw new Error(await res.text())
    setDocs(await res.json())
  }

  useEffect(() => {
    if (!jwt) return
    loadAgents().catch((e) => setLog(e.message))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jwt])

  useEffect(() => {
    if (!jwt || !selectedId) return
    loadAgentDocs(selectedId).catch((e) => setLog(e.message))
  }, [jwt, selectedId])

  const [name, setName] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [model, setModel] = useState('gpt-4o-mini')
  const [temperature, setTemperature] = useState('0.4')
  const [ragEnabled, setRagEnabled] = useState(true)

  useEffect(() => {
    if (!selected) return
    setName(selected.name || '')
    setSystemPrompt(selected.system_prompt || '')
    setModel(selected.model || 'gpt-4o-mini')
    setTemperature(String(selected.temperature ?? 0.4))
    setRagEnabled(Boolean(selected.rag_enabled))
  }, [selectedId])

  async function createAgent() {
    setLog('')
    try {
      const res = await fetch('/api/v1/admin/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwt}` },
        body: JSON.stringify({
          name: name || 'New agent',
          system_prompt: systemPrompt || 'You are Orkio.',
          model,
          temperature: parseFloat(temperature || '0.4'),
          rag_enabled: ragEnabled,
        }),
      })
      if (!res.ok) throw new Error(await res.text())
      await loadAgents()
      setLog('Agent created.')
    } catch (e) {
      setLog(e.message)
    }
  }

  async function saveAgent() {
    if (!selectedId) return
    setLog('')
    try {
      const res = await fetch(`/api/v1/admin/agents/${selectedId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwt}` },
        body: JSON.stringify({
          name,
          system_prompt: systemPrompt,
          model,
          temperature: parseFloat(temperature || '0.4'),
          rag_enabled: ragEnabled,
        }),
      })
      if (!res.ok) throw new Error(await res.text())
      await loadAgents()
      setLog('Saved.')
    } catch (e) {
      setLog(e.message)
    }
  }

  async function deleteAgent() {
    if (!selectedId) return
    if (!confirm('Delete this agent?')) return
    setLog('')
    try {
      const res = await fetch(`/api/v1/admin/agents/${selectedId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${jwt}` },
      })
      if (!res.ok) throw new Error(await res.text())
      setSelectedId('')
      await loadAgents()
      setLog('Deleted.')
    } catch (e) {
      setLog(e.message)
    }
  }

  async function applyLinks() {
    if (!selectedId) return
    setLog('Linking documents...')
    try {
      const chosen = docs.filter((d) => d.linked).map((d) => d.id)
      const res = await fetch(`/api/v1/admin/agents/${selectedId}/documents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwt}` },
        body: JSON.stringify({ document_ids: chosen }),
      })
      if (!res.ok) throw new Error(await res.text())
      await loadAgentDocs(selectedId)
      setLog('Documents linked.')
    } catch (e) {
      setLog(e.message)
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Agents</div>
            <div className="mt-1 text-xs text-orkio-300/80">
              Create specialized agents and scope their knowledge base by linking documents.
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => loadAgents().catch((e)=>setLog(e.message))}>Refresh</Button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="md:col-span-1">
            <div className="text-xs font-semibold text-orkio-300/90">Agent list</div>
            <div className="mt-2 space-y-2">
              {agents.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedId(a.id)}
                  className={`w-full rounded-xl border border-white/10 px-3 py-2 text-left text-sm ${
                    selectedId === a.id ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="font-semibold">{a.name}</div>
                  <div className="text-xs text-orkio-300/70">{a.model} • temp {a.temperature}</div>
                </button>
              ))}
              {!agents.length && <div className="text-xs text-orkio-300/70">No agents yet.</div>}
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-xs font-semibold text-orkio-300/90">Create agent</div>
              <Button className="mt-2 w-full" onClick={createAgent}>Create</Button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm font-semibold">Edit agent</div>

              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                <div>
                  <div className="text-xs text-orkio-300/80">Name</div>
                  <input className="mt-1 w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
                    value={name} onChange={(e)=>setName(e.target.value)} />
                </div>
                <div>
                  <div className="text-xs text-orkio-300/80">Model</div>
                  <input className="mt-1 w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
                    value={model} onChange={(e)=>setModel(e.target.value)} />
                </div>
                <div>
                  <div className="text-xs text-orkio-300/80">Temperature</div>
                  <input className="mt-1 w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
                    value={temperature} onChange={(e)=>setTemperature(e.target.value)} />
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <input type="checkbox" checked={ragEnabled} onChange={(e)=>setRagEnabled(e.target.checked)} />
                  <div className="text-xs text-orkio-300/90">RAG enabled</div>
                </div>
              </div>

              <div className="mt-3">
                <div className="text-xs text-orkio-300/80">System prompt</div>
                <TextArea value={systemPrompt} onChange={setSystemPrompt} placeholder="System prompt..." />
              </div>

              <div className="mt-3 flex gap-2">
                <Button onClick={saveAgent} disabled={!selectedId}>Save</Button>
                <Button variant="ghost" onClick={deleteAgent} disabled={!selectedId}>Delete</Button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold">Document scope</div>
                  <div className="mt-1 text-xs text-orkio-300/80">Only linked documents will be used in RAG for this agent.</div>
                </div>
                <Button onClick={applyLinks} disabled={!selectedId}>Apply links</Button>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-orkio-300/90">
                    <tr>
                      <th className="px-3 py-2">Use</th>
                      <th className="px-3 py-2">Filename</th>
                      <th className="px-3 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {docs.map((d) => (
                      <tr key={d.id} className="border-t border-white/10">
                        <td className="px-3 py-2">
                          <input
                            type="checkbox"
                            checked={!!d.linked}
                            onChange={(e) => {
                              setDocs((prev) =>
                                prev.map((x) => (x.id === d.id ? { ...x, linked: e.target.checked } : x))
                              )
                            }}
                          />
                        </td>
                        <td className="px-3 py-2">{d.filename}</td>
                        <td className="px-3 py-2">{d.status}</td>
                      </tr>
                    ))}
                    {!docs.length && (
                      <tr>
                        <td className="px-3 py-4 text-orkio-300/80" colSpan="3">
                          No documents yet. Upload in Knowledge Base first.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {log && <div className="text-xs text-orkio-300/80">{log}</div>}
          </div>
        </div>
      </Card>
    </div>
  )
}
