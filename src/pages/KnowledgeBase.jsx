import React, { useEffect, useState } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuth } from '../state/auth'

export default function KnowledgeBase() {
  const { jwt } = useAuth()
  const [file, setFile] = useState(null)
  const [docs, setDocs] = useState([])
  const [log, setLog] = useState('')

  async function loadDocs() {
    try {
      const res = await fetch('/api/v1/knowledge/documents', {
        headers: { Authorization: `Bearer ${jwt}` },
      })
      if (!res.ok) throw new Error(await res.text())
      setDocs(await res.json())
    } catch (e) {
      setLog(`Load error: ${e.message}`)
    }
  }

  useEffect(() => {
    if (jwt) loadDocs()
  }, [jwt])

  async function upload() {
    if (!file) return
    setLog('Uploading...')
    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch('/api/v1/knowledge/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${jwt}` },
        body: form,
      })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setLog(`Uploaded: ${data.document_id} (chunks: ${data.chunks})`)
      setFile(null)
      await loadDocs()
    } catch (e) {
      setLog(`Upload error: ${e.message}`)
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="text-sm font-semibold">Knowledge Base</div>
        <div className="mt-2 text-sm text-orkio-300/90">
          Upload documents to enable RAG (retrieval-augmented answers) in chat.
        </div>
        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
          <input
            type="file"
            className="w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <Button onClick={upload} disabled={!file}>
            Upload
          </Button>
        </div>
        {log && <div className="mt-3 text-xs text-orkio-300/80">{log}</div>}
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Documents</div>
          <Button variant="ghost" onClick={loadDocs}>Refresh</Button>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-orkio-300/90">
              <tr>
                <th className="px-3 py-2">Filename</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Created</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.id} className="border-t border-white/10">
                  <td className="px-3 py-2">{d.filename}</td>
                  <td className="px-3 py-2">{d.status}</td>
                  <td className="px-3 py-2 text-xs text-orkio-300/80">{d.created_at}</td>
                </tr>
              ))}
              {!docs.length && (
                <tr>
                  <td className="px-3 py-4 text-orkio-300/80" colSpan="3">No documents yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
