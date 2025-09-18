// NOTE: Using the global fetch available in the Node.js runtime / Next.js server. Removed 'node-fetch' import.
import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import fs from 'fs'
import path from 'path'
import { Client as PgClient } from 'pg'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = body.name || '—'
    const phone = body.phone || '—'
    const serviceType = body.serviceType || '—'
    const description = body.description || '—'
    const lang = body.lang || 'fa'

    const text = `New contact form submission\nName: ${name}\nPhone: ${phone}\nService: ${serviceType}\nDescription: ${description}\nLanguage: ${lang}`

    // Priority: SENDGRID -> SMTP (nodemailer) -> DATABASE_URL (Postgres) -> append to /tmp/messages.json (ephemeral)
    const SENDGRID = process.env.SENDGRID_API_KEY
    const SMTP_HOST = process.env.SMTP_HOST
    const DATABASE_URL = process.env.DATABASE_URL
    const TO_EMAIL = process.env.TO_EMAIL || process.env.FROM_EMAIL || 'you@example.com'
    const FROM_EMAIL = process.env.FROM_EMAIL || 'no-reply@example.com'

    // 1) Try SendGrid
    if (SENDGRID) {
      const payload = {
        personalizations: [{ to: [{ email: TO_EMAIL }] }],
        from: { email: FROM_EMAIL },
        subject: 'New contact form submission',
        content: [{ type: 'text/plain', value: text }]
      }
      const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${SENDGRID}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (!res.ok) {
        const msg = await res.text()
        console.error('SendGrid error', msg)
        // continue to other fallbacks
      } else {
        return NextResponse.json({ success: true, via: 'sendgrid' })
      }
    }

    // 2) Try SMTP via nodemailer
    if (SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: false,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
          }
        })
        await transporter.sendMail({
          from: FROM_EMAIL,
          to: TO_EMAIL,
          subject: 'New contact form submission',
          text
        })
        return NextResponse.json({ success: true, via: 'smtp' })
      } catch (err) {
        console.error('SMTP send error', err)
      }
    }

    // 3) Try to save to Postgres if DATABASE_URL present
    if (DATABASE_URL) {
      try {
        const client = new PgClient({ connectionString: DATABASE_URL })
        await client.connect()
        await client.query('CREATE TABLE IF NOT EXISTS contact_messages(id SERIAL PRIMARY KEY, name TEXT, phone TEXT, service TEXT, description TEXT, lang TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)')
        await client.query('INSERT INTO contact_messages(name, phone, service, description, lang) VALUES($1,$2,$3,$4,$5)', [name, phone, serviceType, description, lang])
        await client.end()
        return NextResponse.json({ success: true, via: 'postgres' })
      } catch (err) {
        console.error('Postgres error', err)
      }
    }

    // 4) Fallback: append to /tmp/messages.json (ephemeral - will not persist permanently on serverless)
    try {
      const tmp = '/tmp/messages.json'
      let arr = []
      if (fs.existsSync(tmp)) {
        const raw = fs.readFileSync(tmp, 'utf-8')
        arr = JSON.parse(raw || '[]')
      }
      arr.push({ name, phone, serviceType, description, lang, createdAt: new Date().toISOString() })
      fs.writeFileSync(tmp, JSON.stringify(arr, null, 2))
      return NextResponse.json({ success: true, via: 'tmp' })
    } catch (err) {
      console.error('tmp write error', err)
    }

    return NextResponse.json({ success: false, message: 'Unable to deliver message' }, { status: 500 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ success: false, message: 'Invalid request' }, { status: 400 })
  }
}
