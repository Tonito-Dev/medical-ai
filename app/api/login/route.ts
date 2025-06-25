import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const USERS_PATH = path.join(process.cwd(), 'users.json')

export async function POST(req: Request) {
  const { username, password } = await req.json()
  const file = await fs.readFile(USERS_PATH, 'utf-8')
  const users = JSON.parse(file)

  if (users[username] === password) {
    return NextResponse.json({ success: true })
  } else {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }
}
