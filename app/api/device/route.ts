import { NextResponse } from 'next/server'
import { getDevices, addDevice } from '@/lib/data'

export async function GET() {
  const devices = await getDevices()
  return NextResponse.json(devices)
}

export async function POST(req: Request) {
  const body = await req.json()

  if (!body.name || !body.model || !body.description || !Array.isArray(body.troubleshooting)) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 })
  }

  await addDevice(body)
  return NextResponse.json({ success: true })
}
