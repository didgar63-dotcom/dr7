'use client'
import React, { useState } from 'react'

export default function ContactForm({ t, lang }: { t: any, lang: string }) {
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    setError(null)
    const form = new FormData(e.currentTarget)
    const data: any = {}
    form.forEach((v,k) => data[k] = v)
    data.lang = lang
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      const j = await res.json()
      if (res.ok && j.success) {
        setSuccess(t.successMsg || 'Sent')
        e.currentTarget.reset()
      } else {
        setError(j.message || 'Error sending')
      }
    } catch (err: any) {
      setError('Network error')
    } finally {
      setSending(false)
      setTimeout(()=>{ setSuccess(null); setError(null) }, 5000)
    }
  }

  return (
    <section id="contact" className="py-12">
      <div className="card max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold mb-4">{t.contactTitle}</h3>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">{t.name}</label>
            <input name="name" required className="w-full p-3 rounded-md border" />
          </div>
          <div>
            <label className="block mb-1">{t.phone}</label>
            <input name="phone" required className="w-full p-3 rounded-md border" />
          </div>
          <div>
            <label className="block mb-1">{t.serviceType}</label>
            <select name="serviceType" className="w-full p-3 rounded-md border" defaultValue="thesis">
              <option value="thesis">{t.service1}</option>
              <option value="analysis">{t.service2}</option>
              <option value="article">{t.service3}</option>
            </select>
          </div>
          <div>
            <label className="block mb-1">{t.description}</label>
            <textarea name="description" rows={4} className="w-full p-3 rounded-md border" required />
          </div>
          <div>
            <button type="submit" className="btn-primary w-full">{sending ? '...' : t.send}</button>
          </div>
          {success && <div className="p-3 bg-green-100 text-green-800 rounded">{success}</div>}
          {error && <div className="p-3 bg-red-100 text-red-800 rounded">{error}</div>}
        </form>
      </div>
    </section>
  )
}
