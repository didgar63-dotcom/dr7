import React from 'react'

export default async function Page({ params, searchParams }: any) {
  const lang = params.lang || 'fa'
  const ADMIN = process.env.ADMIN_SECRET || ''
  let messages = []
  try {
    if (ADMIN) {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/api/messages?key=${ADMIN}`, { cache: 'no-store' })
      const j = await res.json()
      if (j.success) messages = j.messages || []
    }
  } catch (err) {
    console.error(err)
  }

  return (
    <div className="container py-12">
      <h2 className="text-2xl font-bold mb-4">Admin — Messages</h2>
      {!process.env.ADMIN_SECRET && <div className="p-3 bg-yellow-100 text-yellow-900 rounded mb-4">ADMIN_SECRET not set. Set environment variable to enable admin view.</div>}
      <div className="space-y-4">
        {messages.length === 0 && <div className="p-4 bg-gray-50 rounded">No messages found.</div>}
        {messages.map((m: any, idx: number) => (
          <div key={idx} className="card">
            <div><strong>{m.name}</strong> — {m.phone}</div>
            <div className="text-sm text-gray-600">{m.serviceType}</div>
            <div className="mt-2">{m.description}</div>
            <div className="text-xs text-gray-400 mt-2">{m.createdAt}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
