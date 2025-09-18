import { NextResponse } from 'next/server'
import fs from 'fs'

export async function GET(request: Request) {
  const ADMIN = process.env.ADMIN_SECRET
  const url = new URL(request.url)
  const key = url.searchParams.get('key')
  if (!ADMIN || key !== ADMIN) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }
  // Try Postgres? For simplicity, read /tmp/messages.json if exists
  try {
    const tmp = '/tmp/messages.json'
    let arr = []
    if (fs.existsSync(tmp)) {
      const raw = fs.readFileSync(tmp, 'utf-8')
      arr = JSON.parse(raw || '[]')
    }
    return NextResponse.json({ success: true, messages: arr })
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error reading messages' }, { status: 500 })
  }
}
