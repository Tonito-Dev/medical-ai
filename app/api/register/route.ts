import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const USERS_PATH = path.join(process.cwd(), 'users.json')

export async function POST(req: Request) {
  const { username, password } = await req.json()

  if (!username || !password) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  const file = await fs.readFile(USERS_PATH, 'utf-8')
  const users = JSON.parse(file)

  if (users[username]) {
    return NextResponse.json({ error: 'Username already exists' }, { status: 409 })
  }

  users[username] = password
  await fs.writeFile(USERS_PATH, JSON.stringify(users, null, 2), 'utf-8')

  return NextResponse.json({ success: true })
}
