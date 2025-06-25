import { promises as fs } from 'fs'
import path from 'path'

const filePath = path.join(process.cwd(), 'devices.json')

type RawDeviceData = {
  [deviceName: string]: {
    model: string
    description: string
    troubleshooting_guide: string[]
  }
}

export type Device = {
  name: string
  model: string
  description: string
  troubleshooting: string[]
}

export async function getDevices(): Promise<Device[]> {
  try {
    const data = await fs.readFile(filePath, 'utf-8')
    const raw: RawDeviceData = JSON.parse(data)

    return Object.entries(raw).map(([name, value]) => ({
      name,
      model: value.model,
      description: value.description,
      troubleshooting: value.troubleshooting_guide,
    }))
  } catch (err) {
    return []
  }
}

export async function addDevice(newDevice: Device): Promise<void> {
  const data = await fs.readFile(filePath, 'utf-8')
  const raw: RawDeviceData = JSON.parse(data)

  raw[newDevice.name] = {
    model: newDevice.model,
    description: newDevice.description,
    troubleshooting_guide: newDevice.troubleshooting,
  }

  await fs.writeFile(filePath, JSON.stringify(raw, null, 2), 'utf-8')
}